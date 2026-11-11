"use client";

/**
 * InvestigazioneForm — Delitti Con Diletto
 *
 * Meccanismo di sblocco: "Lucchetto Digitale Animato"
 * - 7 perni SVG si sollevano man mano che si digita "dragone"
 * - Lettera sbagliata → shake rosso sull'input
 * - Tutte le lettere giuste → grillo si apre, lucchetto sfuma → form appare
 *
 * Stack: Anime.js v4 (API modulare) + Framer Motion + React 19 + Tailwind
 */

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { animate } from "animejs";

/* ─────────────────────────────────────────────────────────
   COSTANTI
───────────────────────────────────────────────────────── */

const SECRET = "dragone"; // 7 lettere
const TOTAL  = SECRET.length;

const SOSPETTATI = [
  { id: "col-vanini", label: "COL. VANINI" },
  { id: "angela",     label: "ANGELA"      },
  { id: "luana",      label: "LUANA"       },
  { id: "massimo",    label: "MASSIMO"     },
  { id: "ivan",       label: "IVAN"        },
];

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: LockSVG
   Lucchetto con 7 perni animabili via Anime.js
   ID esposti: lock-shackle, lock-body, pin-0 … pin-6
───────────────────────────────────────────────────────── */

function LockSVG() {
  // Dimensioni viewport SVG: 160 × 200
  const PIN_Y_DOWN = 118; // y pern in posizione "abbassato"
  const PIN_Y_UP   = 104; // y perno in posizione "sollevato"
  const PINS = Array.from({ length: TOTAL }, (_, i) => ({
    id: `pin-${i}`,
    x: 32 + i * 14.5, // distribuzione orizzontale
  }));

  return (
    <svg
      id="lock-svg"
      viewBox="0 0 160 200"
      width="160"
      height="200"
      aria-hidden="true"
      className="drop-shadow-[0_0_24px_rgba(246,187,9,0.08)]"
    >
      {/* ── Definizioni: gradienti e filtri ── */}
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#2a0c14" />
          <stop offset="100%" stopColor="#1a0809" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%"   stopColor="#f6bb09" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#c59507" stopOpacity="0.7" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* ── Grillo (shackle) — la U superiore che si apre ── */}
      <g id="lock-shackle" style={{ transformOrigin: "80px 75px" }}>
        {/* Barra sinistra */}
        <line x1="52" y1="75" x2="52" y2="44" stroke="url(#goldGrad)" strokeWidth="7" strokeLinecap="round" />
        {/* Barra destra */}
        <line x1="108" y1="75" x2="108" y2="44" stroke="url(#goldGrad)" strokeWidth="7" strokeLinecap="round" />
        {/* Arco superiore */}
        <path
          d="M52,44 Q52,18 80,18 Q108,18 108,44"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>

      {/* ── Corpo del lucchetto ── */}
      <g id="lock-body">
        {/* Rettangolo principale */}
        <rect
          x="22" y="72" width="116" height="96" rx="8"
          fill="url(#bodyGrad)"
          stroke="#c59507"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />

        {/* Banda decorativa superiore */}
        <rect x="22" y="72" width="116" height="8" rx="4" fill="#c59507" fillOpacity="0.12" />

        {/* Fessura per la chiave — sfondo scuro */}
        <rect
          x="26" y="112" width="108" height="24" rx="4"
          fill="#0d0204"
          stroke="#c59507"
          strokeWidth="1"
          strokeOpacity="0.3"
        />

        {/* ── 7 Perni — animati da Anime.js ── */}
        {PINS.map((pin) => (
          <g key={pin.id} id={pin.id}>
            {/* Cilindretto superiore del perno */}
            <rect
              x={pin.x}
              y={PIN_Y_DOWN}
              width="8"
              height="18"
              rx="3"
              fill="#c59507"
              fillOpacity="0.55"
              stroke="#f6bb09"
              strokeWidth="0.8"
              strokeOpacity="0.4"
            />
            {/* Testa del perno (dischetto) */}
            <circle
              cx={pin.x + 4}
              cy={PIN_Y_DOWN}
              r="4"
              fill="#f6bb09"
              fillOpacity="0.8"
              filter="url(#glow)"
            />
          </g>
        ))}

        {/* Buco della serratura */}
        <circle cx="80" cy="148" r="8" fill="#0d0204" stroke="#c59507" strokeWidth="1" strokeOpacity="0.5" />
        <rect x="77" y="148" width="6" height="12" rx="2" fill="#0d0204" />

        {/* Rivetti decorativi angoli */}
        {[[30,80],[130,80],[30,160],[130,160]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2.5" fill="#c59507" fillOpacity="0.3" />
        ))}
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: LockScreen
───────────────────────────────────────────────────────── */

interface LockScreenProps {
  onUnlocked: () => void;
}

function LockScreen({ onUnlocked }: LockScreenProps) {
  // currentIndex: quante lettere corrette in sequenza sono state digitate
  const [currentIndex, setCurrentIndex] = useState(0);
  const [typedLetters, setTypedLetters] = useState<string[]>([]);

  // Ref per gestire lo shake senza re-render
  const inputRef      = useRef<HTMLInputElement>(null);
  const dotsRef       = useRef<HTMLDivElement>(null);
  const isAnimating   = useRef(false);
  const isCompleted   = useRef(false);

  // Focus automatico all'input nascosto (senza far scorrere la pagina)
  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  /* Solleva il perno i-esimo con Anime.js v4 */
  const liftPin = useCallback((index: number) => {
    const pinEl = document.getElementById(`pin-${index}`);
    if (!pinEl) return;
    animate(pinEl, {
      translateY: -14,
      duration: 220,
      ease: "outBack",
    });
    // Illumina la testa del perno
    const circle = pinEl.querySelector("circle");
    if (circle) {
      animate(circle, {
        fillOpacity: [0.8, 1],
        duration: 200,
        ease: "outQuad",
      });
    }
  }, []);

  /* Shake dell'input e ripristino perni errati */
  const shakeError = useCallback(() => {
    const dotsEl = dotsRef.current;
    if (!dotsEl) return;
    animate(dotsEl, {
      translateX: [
        { to: -8, duration: 60 },
        { to:  8, duration: 60 },
        { to: -6, duration: 60 },
        { to:  6, duration: 60 },
        { to:  0, duration: 60 },
      ],
      ease: "linear",
    });
  }, []);

  /* Animazione di apertura del lucchetto e transizione al form */
  const openLock = useCallback(() => {
    if (isCompleted.current) return;
    isCompleted.current = true;

    const shackleEl = document.getElementById("lock-shackle");
    const bodyEl    = document.getElementById("lock-body");
    const svgEl     = document.getElementById("lock-svg");

    // Fase 1 — grillo sale e ruota (apre)
    if (shackleEl) {
      animate(shackleEl, {
        translateY: -28,
        rotate: 30,
        duration: 600,
        ease: "outBack",
      });
    }

    // Fase 2 — lucchetto sfuma verso il basso (con delay)
    setTimeout(() => {
      if (svgEl) {
        animate(svgEl, {
          opacity:    0,
          translateY: 30,
          duration:   500,
          ease:       "inQuad",
        });
      }
      if (bodyEl) {
        animate(bodyEl, {
          opacity:  0,
          duration: 400,
          ease:     "inQuad",
        });
      }
    }, 700);

    // Fase 3 — notifica il padre che sblocco è avvenuto
    setTimeout(() => {
      onUnlocked();
    }, 1300);
  }, [onUnlocked]);

  /* Handler principale: cattura ogni tasto */
  const handleKeyDown = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (isAnimating.current || isCompleted.current) return;

      const raw   = e.target.value;
      const typed = raw.slice(-1).toLowerCase(); // solo l'ultimo carattere digitato
      if (!typed) return;

      // Resetta il valore dell'input (accumuliamo noi la logica)
      if (inputRef.current) inputRef.current.value = "";

      const expectedChar = SECRET[currentIndex];

      if (typed === expectedChar) {
        // ── Lettera corretta ──
        isAnimating.current = true;
        const newIndex = currentIndex + 1;
        setCurrentIndex(newIndex);
        setTypedLetters((prev) => [...prev, typed]);
        liftPin(currentIndex);

        setTimeout(() => {
          isAnimating.current = false;
          if (newIndex === TOTAL) {
            openLock();
          }
        }, 250);
      } else {
        // ── Lettera sbagliata ──
        shakeError();
        // Lampeggio rosso temporaneo sui dots
        setTypedLetters((prev) => [...prev]);
      }
    },
    [currentIndex, liftPin, openLock, shakeError]
  );

  return (
    <motion.section
      key="lock"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-2xl mx-auto px-6 py-20 flex flex-col items-center text-center gap-10"
      onClick={() => inputRef.current?.focus()}
    >
      {/* ── Intestazione ── */}
      <div className="space-y-5">
        <div className="flex items-center gap-4 justify-center">
          <span className="block h-px w-12 bg-oro-lusso-500/40" />
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-oro-lusso-500/70">
            Accesso riservato
          </span>
          <span className="block h-px w-12 bg-oro-lusso-500/40" />
        </div>

        <h2 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-oro-lusso-100 uppercase leading-tight">
          Sblocca<br />l&apos;Indagine
        </h2>

        <div className="flex items-center justify-center gap-3">
          <span className="block h-px w-16 bg-[#fef8e6]/10" />
          <span className="text-oro-lusso-600 text-base">✦</span>
          <span className="block h-px w-16 bg-[#fef8e6]/10" />
        </div>

        <p className="font-sans text-sm font-light text-teatro-bordeaux-200/55 max-w-md leading-relaxed tracking-wide">
          Prima di formulare la tua accusa, risolvi l&apos;enigma, trova il codice e sblocca il modulo.
        </p>
      </div>

      {/* ── Lucchetto SVG ── */}
      <div className="relative">
        <LockSVG />
      </div>

      {/* ── 7 Slot lettere (dots) ── */}
      <div
        ref={dotsRef}
        className="flex items-center justify-center gap-3"
        aria-label="Codice inserito"
      >
        {Array.from({ length: TOTAL }).map((_, i) => {
          const isActive = i < typedLetters.length;
          return (
            <div
              key={i}
              className={`
                relative flex items-end justify-center
                w-8 h-10 pb-0
                transition-all duration-200
              `}
            >
              {/* Lettera visibile */}
              <span
                className={`
                  font-serif text-lg tracking-widest uppercase
                  transition-all duration-300
                  ${isActive ? "text-[#f6bb09] font-bold opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}
                `}
              >
                {isActive ? "•" : ""}
              </span>
              {/* Linea base — slot (marcata, spessa, oro) */}
              <span
                className={`
                  absolute bottom-0 left-0 right-0 transition-all duration-300
                  ${isActive
                    ? "h-[3px] bg-[#f6bb09] shadow-[0_0_8px_rgba(246,187,9,0.7)]"
                    : "h-[2px] bg-[#f6bb09]/40"
                  }
                  ${i === currentIndex ? "h-[3px] bg-[#f6bb09] shadow-[0_0_10px_rgba(246,187,9,0.9)]" : ""}
                `}
              />
            </div>
          );
        })}
      </div>

      {/* ── Input invisibile che cattura la digitazione ── */}
      <input
        ref={inputRef}
        type="text"
        aria-label="Digita il codice segreto"
        className="
          fixed opacity-0 pointer-events-none w-px h-px
          top-1/2 left-1/2 overflow-hidden
        "
        onChange={handleKeyDown}
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />

      {/* Indicatore "clicca per digitare" */}
      <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-oro-lusso-500/70 italic select-none">
        — digita il codice per aprire il lucchetto —
      </p>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: InvestigationForm
   Il form originale — avvolto nell'effetto sipario
───────────────────────────────────────────────────────── */

function InvestigationForm() {
  const [selezionati,        setSelezionati]        = useState<string[]>([]);
  const [dinamica,           setDinamica]           = useState("");
  const [emailDestinatario,  setEmailDestinatario]  = useState("");
  const [nomeDestinatario,   setNomeDestinatario]   = useState("");
  const [isSubmitting,       setIsSubmitting]       = useState(false);
  const [isSuccess,          setIsSuccess]          = useState(false);

  const accusaRef = useRef<HTMLDivElement>(null);

  // Quando il form si sblocca e viene montato, scorre automaticamente su "Accusa"
  useEffect(() => {
    const scrollToAccusa = () => {
      const el = accusaRef.current;
      if (!el) return;

      const isDesktop = window.innerWidth >= 768;
      // Su desktop consideriamo l'ingombro della spada (~110px) per posizionare Accusa subito sotto
      const offset = isDesktop ? 130 : 24;
      const rect = el.getBoundingClientRect();
      const targetY = Math.max(0, rect.top + window.scrollY - offset);

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
    };

    // RAF + breve ritardo per garantire che il layout post-sblocco sia completamente calcolato
    const rafId = requestAnimationFrame(() => {
      setTimeout(scrollToAccusa, 60);
    });

    return () => cancelAnimationFrame(rafId);
  }, []);

  const toggleSospettato = (id: string) => {
    setSelezionati((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  /* ── Invio del form all'API ── */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !emailDestinatario) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/verifica-delitto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sospettatiSelezionati: selezionati,
          dinamica,
          emailDestinatario,
          nomeDestinatario: nomeDestinatario || "Detective",
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        alert(`Errore nell'invio: ${errorData.errore || "Errore sconosciuto (status " + res.status + ")"}`);
        return; // Interrompi e non mostrare successo
      }

      // Se ok, mostra successo
      setIsSuccess(true);
    } catch (err: unknown) {
      alert("Errore di rete o server irraggiungibile.");
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ── Schermata di conferma — sostituisce l'intero form ── */
  if (isSuccess) {
    return (
      <motion.section
        key="success"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl mx-auto px-6 py-32 flex flex-col items-center text-center gap-10"
      >
        {/* Icona decorativa */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6, ease: "backOut" }}
          className="text-4xl"
          aria-hidden="true"
        >
          ✉️
        </motion.div>

        {/* Badge */}
        <div className="flex items-center gap-4 justify-center">
          <span className="block h-px w-12 bg-oro-lusso-500/40" />
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-oro-lusso-500/70">
            Accusa consegnata
          </span>
          <span className="block h-px w-12 bg-oro-lusso-500/40" />
        </div>

        {/* Titolo */}
        <h2 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-oro-lusso-100 uppercase leading-tight">
          Il Destino<br />ha Ricevuto
        </h2>

        {/* Separatore */}
        <div className="flex items-center justify-center gap-3">
          <span className="block h-px w-16 bg-[#fef8e6]/10" />
          <span className="text-oro-lusso-600 text-base">✦</span>
          <span className="block h-px w-16 bg-[#fef8e6]/10" />
        </div>

        {/* Testo */}
        <p className="font-sans text-base font-light text-teatro-bordeaux-200/60 max-w-md leading-relaxed tracking-wide">
          Le tue deduzioni sono state consegnate al destino.
          <br />
          <span className="italic text-teatro-bordeaux-200/45">
            Controlla la tua casella di posta per scoprire la verità.
          </span>
        </p>

        <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-oro-lusso-500/70 italic">
          — il sipario è calato —
        </p>
      </motion.section>
    );
  }

  /* ── Form principale ── */
  return (
    <motion.section
      key="form"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-3xl mx-auto px-6 py-12 md:py-16 space-y-16"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-16">

        {/* ── Divisore Accusa (Punto di atterraggio scroll post-sblocco) ── */}
        <div
          ref={accusaRef}
          id="sezione-accusa"
          className="flex items-center gap-6 scroll-mt-6 md:scroll-mt-32"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-oro-lusso-700/50 to-transparent" />
          <span className="font-serif text-oro-lusso-600 text-sm tracking-[0.3em] uppercase">
            Accusa
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-oro-lusso-700/50 to-transparent" />
        </div>

        {/* ── Selezione colpevole ── */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-widest text-oro-lusso-100 uppercase">
              Seleziona il Colpevole
            </h2>
            <p className="font-sans text-xs text-teatro-bordeaux-300 tracking-[0.2em] uppercase">
              Indica uno o più sospettati
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SOSPETTATI.map((s) => {
              const isChecked = selezionati.includes(s.id);
              return (
                <label
                  key={s.id}
                  htmlFor={s.id}
                  className={`
                    group flex items-center gap-4 p-4 rounded-sm border cursor-pointer
                    transition-all duration-300 ease-out select-none
                    ${isChecked
                      ? "border-oro-lusso-500/70 bg-oro-lusso-950/30 shadow-[inset_0_0_20px_rgba(246,187,9,0.04)]"
                      : "border-teatro-bordeaux-800/60 bg-teatro-bordeaux-900/20 hover:border-oro-lusso-700/40 hover:bg-teatro-bordeaux-900/40"
                    }
                  `}
                >
                  <div
                    className={`
                      relative flex-shrink-0 w-5 h-5 rounded-sm border transition-all duration-200
                      ${isChecked
                        ? "border-oro-lusso-500 bg-oro-lusso-500/20"
                        : "border-teatro-bordeaux-600 bg-transparent group-hover:border-oro-lusso-700/60"
                      }
                    `}
                  >
                    {isChecked && (
                      <svg
                        className="absolute inset-0 m-auto w-3 h-3 text-oro-lusso-400"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="2,6 5,9 10,3" />
                      </svg>
                    )}
                  </div>
                  <input
                    type="checkbox"
                    id={s.id}
                    checked={isChecked}
                    onChange={() => toggleSospettato(s.id)}
                    className="sr-only"
                  />
                  <span
                    className={`
                      font-serif tracking-[0.2em] text-sm uppercase transition-colors duration-200
                      ${isChecked ? "text-oro-lusso-300" : "text-teatro-bordeaux-200 group-hover:text-oro-lusso-100/70"}
                    `}
                  >
                    {s.label}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* ── Divisore ── */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-teatro-bordeaux-700/40 to-transparent" />

        {/* ── Dinamica del delitto ── */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-widest text-oro-lusso-100 uppercase">
              Spiega la Dinamica del Delitto
            </h2>
            <p className="font-sans text-xs text-[#f6bb09] font-bold tracking-[0.2em] uppercase">
              Cosa ha tradito il colpevole?
            </p>
          </div>

          <div className="relative group">
            <textarea
              id="dinamica-delitto"
              value={dinamica}
              onChange={(e) => setDinamica(e.target.value)}
              placeholder="Esponi la tua teoria investigativa. Ogni dettaglio conta. Nulla è casuale in questa storia..."
              rows={8}
              className="
                w-full bg-teatro-bordeaux-900/20 border border-teatro-bordeaux-800/60
                rounded-sm px-6 py-5
                font-sans text-sm text-teatro-bordeaux-100 leading-relaxed
                placeholder:text-oro-lusso-600/60 placeholder:italic
                resize-none transition-all duration-300 ease-out
                focus:outline-none focus:border-oro-lusso-600/50
                focus:bg-teatro-bordeaux-900/30
                focus:shadow-[0_0_30px_rgba(246,187,9,0.04),inset_0_0_20px_rgba(246,187,9,0.02)]
              "
            />
            <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-oro-lusso-700/30 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/60" />
            <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-oro-lusso-700/30 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/60" />
            <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-oro-lusso-700/30 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/60" />
            <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-oro-lusso-700/30 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/60" />
          </div>
        </div>

        {/* ── Divisore ── */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-teatro-bordeaux-700/40 to-transparent" />

        {/* ── Campi contatto: Nome + Email ── */}
        <div className="space-y-8">
          <div className="space-y-2">
            <h2 className="font-serif text-3xl md:text-4xl font-light tracking-widest text-oro-lusso-100 uppercase">
              Dove Recapitare il Verdetto
            </h2>
            <p className="font-sans text-xs text-[#f6bb09] font-bold tracking-[0.2em] uppercase">
              Riceverai il responso via email
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {/* Campo Nome */}
            <div className="relative group">
              <label
                htmlFor="nome-detective"
                className="block font-sans text-[10px] uppercase tracking-[0.25em] text-[#f6bb09] font-bold mb-2"
              >
                Il tuo Nome <span className="opacity-60">(opzionale)</span>
              </label>
              <input
                id="nome-detective"
                type="text"
                value={nomeDestinatario}
                onChange={(e) => setNomeDestinatario(e.target.value)}
                placeholder="Detective…"
                autoComplete="given-name"
                className="
                  w-full bg-teatro-bordeaux-900/20 border border-teatro-bordeaux-800/60
                  rounded-sm px-6 py-4
                  font-sans text-sm text-teatro-bordeaux-100
                  placeholder:text-oro-lusso-600/50 placeholder:italic
                  transition-all duration-300 ease-out
                  focus:outline-none focus:border-oro-lusso-600/50
                  focus:bg-teatro-bordeaux-900/30
                  focus:shadow-[0_0_20px_rgba(246,187,9,0.04)]
                "
              />
              {/* Angoli decorativi */}
              <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-oro-lusso-700/20 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/50" />
              <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-oro-lusso-700/20 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/50" />
            </div>

            {/* Campo Email */}
            <div className="relative group">
              <label
                htmlFor="email-detective"
                className="block font-sans text-[10px] uppercase tracking-[0.25em] text-[#f6bb09] font-bold mb-2"
              >
                La tua Email{" "}
                <span className="text-[#f6bb09]/70">(dove riceverai il verdetto)</span>
              </label>
              <input
                id="email-detective"
                type="email"
                required
                value={emailDestinatario}
                onChange={(e) => setEmailDestinatario(e.target.value)}
                placeholder="iltuoverdetto@mail.it"
                autoComplete="email"
                className="
                  w-full bg-teatro-bordeaux-900/20 border border-teatro-bordeaux-800/60
                  rounded-sm px-6 py-4
                  font-sans text-sm text-teatro-bordeaux-100
                  placeholder:text-oro-lusso-600/50 placeholder:italic
                  transition-all duration-300 ease-out
                  focus:outline-none focus:border-oro-lusso-600/50
                  focus:bg-teatro-bordeaux-900/30
                  focus:shadow-[0_0_20px_rgba(246,187,9,0.04)]
                "
              />
              <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-oro-lusso-700/20 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/50" />
              <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-oro-lusso-700/20 pointer-events-none transition-colors duration-300 group-focus-within:border-oro-lusso-500/50" />
            </div>
          </div>
        </div>

        {/* ── Pulsante Invia ── */}
        <div className="flex flex-col items-center gap-3 pt-4">
          <button
            type="submit"
            disabled={isSubmitting || !emailDestinatario.trim()}
            className={`
              relative px-14 py-4
              font-serif text-sm tracking-[0.35em] uppercase
              rounded-sm transition-all duration-500 select-none
              ${isSubmitting || !emailDestinatario.trim()
                ? "border border-oro-lusso-700/40 text-oro-lusso-600/40 bg-teatro-bordeaux-900/10 cursor-not-allowed opacity-60"
                : "border border-oro-lusso-600/50 text-oro-lusso-300 bg-teatro-bordeaux-900/20 cursor-pointer hover:bg-oro-lusso-600/10 hover:border-oro-lusso-500 hover:text-oro-lusso-200 hover:shadow-[0_0_30px_rgba(246,187,9,0.08)]"
              }
            `}
          >
            {isSubmitting ? (
              <span className="flex items-center gap-3">
                <span
                  className="inline-block w-3 h-3 border border-oro-lusso-500/40 border-t-oro-lusso-400 rounded-full animate-spin"
                  aria-hidden="true"
                />
                Analisi degli indizi in corso…
              </span>
            ) : (
              "Consegna l'Accusa"
            )}
          </button>

          {!emailDestinatario.trim() && (
            <p className="font-sans text-xs text-oro-lusso-500/70 tracking-[0.15em] uppercase italic">
              — inserisci la tua email per procedere —
            </p>
          )}
        </div>

      </form>
    </motion.section>
  );
}


/* ─────────────────────────────────────────────────────────
   COMPONENTE PRINCIPALE: InvestigazioneForm
───────────────────────────────────────────────────────── */

export default function InvestigazioneForm() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {isUnlocked ? (
        <InvestigationForm key="form" />
      ) : (
        <LockScreen key="lock" onUnlocked={() => setIsUnlocked(true)} />
      )}
    </AnimatePresence>
  );
}
