"use client";

import { motion } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   INTERFACCIA
───────────────────────────────────────────────────────── */

/**
 * Tipizzazione di una recensione utente (es. Facebook)
 */
interface Review {
  id: string;
  citazione: string;
  nomeUtente: string;
  piattaforma?: string; // default: "Facebook"
  rating?: number;      // 1–5 stelle, default: 5
}

/* ─────────────────────────────────────────────────────────
   DATI REALI — Recensioni Facebook
───────────────────────────────────────────────────────── */

const REVIEWS: Review[] = [
  {
    id: "r1",
    citazione:
      "Un'esperienza unica, avete animato la serata, trasformando una semplice cena in un evento divertente e pieno di suspance… in più date l'opportunità di interagire alle persone presenti. Grazie di tutto… CONSIGLIATISSIMI!!!",
    nomeUtente: "Emanuele Petri",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r2",
    citazione:
      "Bellissima serata di San Silvestro con il delitto del Dragone. Protagonisti preparati e bravi a tenere la scena, ospiti attenti e molto coinvolti per scoprire l'assassino. Assolutamente consigliato per una serata all'insegna del divertimento attivo.",
    nomeUtente: "Walter Borghino",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r3",
    citazione: "Grandi! Storie belle e appassionanti!",
    nomeUtente: "Carmelo Recupero",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r4",
    citazione: "Storie avvincenti e serate divertenti. Consigliati.",
    nomeUtente: "Tiziana Parra",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r5",
    citazione: "Molto bravi e divertenti le serate.",
    nomeUtente: "La Catarsi",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r6",
    citazione:
      "Attori molto bravi e appassionati, capaci di coinvolgere il pubblico. Storie avvincenti e ben costruite, in grado di mantenere alta l'attenzione fino alla fine. Uno spettacolo piacevole e ben riuscito.",
    nomeUtente: "Margherita Napolitani",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r7",
    citazione:
      "Seguiamo l'ispettore Manganello ormai da molto tempo! Spettacoli sempre appassionanti e soluzioni mai scontate. Consigliatissimi!",
    nomeUtente: "Alessandro Vichi",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r8",
    citazione:
      "Spettacolo divertente e coinvolgente, curato nella trama, nella scenografia e nei costumi. Attori preparati e simpatici. Consigliato!",
    nomeUtente: "Ciro Iperti",
    piattaforma: "Facebook",
    rating: 5,
  },
  {
    id: "r9",
    citazione:
      "Trame chiare e coinvolgenti! Ironia e professionalità! Una serata coinvolgente che allena la mente e lo spirito!",
    nomeUtente: "Daniela Salvia",
    piattaforma: "Facebook",
    rating: 5,
  },
];

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: StarRating
   5 stelline minimaliste in oro — rating visivo "Quiet Luxury"
───────────────────────────────────────────────────────── */

function StarRating({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex items-center gap-[3px] mb-4" aria-label={`${rating} stelle su 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          className={`w-3 h-3 ${
            i < rating ? "text-oro-lusso-400" : "text-white/15"
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 15.347l-3.95 2.878c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.064 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.951-.69L9.049 2.927z" />
        </svg>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: ReviewCard
───────────────────────────────────────────────────────── */

function ReviewCard({ review }: { review: Review }) {
  const piattaforma = review.piattaforma ?? "Facebook";

  return (
    <div
      className="
        relative flex-shrink-0
        h-full flex flex-col
        w-[85vw] sm:w-fit min-w-[300px] max-w-[420px]
        bg-gradient-to-br from-[#1e0a10] to-[#2a0c14]
        border border-teatro-bordeaux-800/25
        rounded-sm px-8 py-8 md:px-10 md:py-10
        mx-4
        group
      "
    >
      {/* Virgolette decorative in background */}
      <span
        className="
          pointer-events-none select-none
          absolute -top-2 left-6
          font-serif text-[8rem] leading-none
          text-oro-lusso-500/10
          group-hover:text-oro-lusso-500/18
          transition-colors duration-500
        "
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Stelline rating */}
      <StarRating rating={review.rating} />

      {/* Corpo della citazione */}
      <p
        className="
          relative z-10 flex-1
          font-serif text-base font-light
          text-oro-lusso-50/85
          leading-relaxed
          mb-7
          italic
        "
      >
        {review.citazione}
      </p>

      {/* Footer card: nome utente + piattaforma */}
      <div className="flex items-center justify-between gap-4 mt-auto">
        {/* Linea decorativa */}
        <div className="h-px flex-1 bg-gradient-to-r from-oro-lusso-400/40 to-transparent" />

        <div className="text-right shrink-0">
          <p
            className="
              font-sans text-[10px] uppercase tracking-[0.22em]
              font-semibold text-oro-lusso-400
            "
          >
            {review.nomeUtente}
          </p>
          <p className="font-sans text-[9px] uppercase tracking-widest text-white/25 mt-0.5">
            {piattaforma}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   SUB-COMPONENTE: MarqueeTrack
   Logica di animazione infinita — invariata.
───────────────────────────────────────────────────────── */

function MarqueeTrack({
  reviews,
  reverse = false,
}: {
  reviews: Review[];
  reverse?: boolean;
}) {
  return (
    <div className="relative overflow-hidden">
      {/* Sfumatura sinistra */}
      <div
        className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10
          bg-gradient-to-r from-teatro-bordeaux-950 to-transparent"
        aria-hidden="true"
      />
      {/* Sfumatura destra */}
      <div
        className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10
          bg-gradient-to-l from-teatro-bordeaux-950 to-transparent"
        aria-hidden="true"
      />

      {/* Track animata */}
      <div
        className={`
          flex w-max
          ${reverse ? "animate-marquee-reverse" : "animate-marquee"}
          hover:[animation-play-state:paused]
        `}
      >
        {/* Primo set */}
        {reviews.map((r) => (
          <ReviewCard key={`a-${r.id}`} review={r} />
        ))}
        {/* Duplicato per loop seamless */}
        {reviews.map((r) => (
          <ReviewCard key={`b-${r.id}`} review={r} />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────
   COMPONENTE PRINCIPALE: PressReviews
───────────────────────────────────────────────────────── */
export default function PressReviews() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-teatro-bordeaux-950
        py-28
        border-t border-teatro-bordeaux-800/20
      "
    >
      {/* Alone dorato centrale */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
          w-[600px] h-[300px] rounded-full
          bg-oro-lusso-500/4 blur-[100px]"
        aria-hidden="true"
      />

      {/* ── Intestazione sezione ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-16 px-6 space-y-5"
      >
        {/* Sopratitolo */}
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-oro-lusso-400/60">
          La Voce del Pubblico
        </p>

        {/* Titolo principale */}
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-oro-lusso-100 leading-tight">
          Dicono di Noi
        </h2>

        {/* Separatore */}
        <div className="h-px w-24 bg-gradient-to-r from-transparent via-oro-lusso-400/60 to-transparent mx-auto" />

        {/* Sottotitolo */}
        <p className="font-sans text-sm font-light tracking-wide text-teatro-bordeaux-200/50 max-w-sm mx-auto leading-relaxed">
          Il pubblico ha preso posto in prima fila.
        </p>
      </motion.div>

      {/* ── Marquee riga 1 — scorre a sinistra ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="mb-5"
      >
        <MarqueeTrack reviews={REVIEWS} />
      </motion.div>

      {/* ── Marquee riga 2 — scorre a destra (invertita) per ritmo visivo ── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.35 }}
      >
        <MarqueeTrack reviews={[...REVIEWS].reverse()} reverse />
      </motion.div>
    </section>
  );
}
