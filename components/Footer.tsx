/**
 * Footer — Delitti Con Diletto
 *
 * Server Component (nessuna interattività client richiesta).
 * Chiude elegantemente ogni pagina del sito con il "sipario" finale.
 * Posizionato in layout.tsx per persistenza globale su tutti i percorsi.
 */

import Link from "next/link";

/* ── Link rapidi (Policy & Legal) ─────────────────────── */
const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
] as const;

/* ── Link di navigazione rapida ───────────────────────── */
const NAV_LINKS = [
  { label: "Chi Sono", href: "/chi-siamo" },
  { label: "Libri", href: "/libri-attivi" },
  { label: "Spettacoli", href: "/spettacoli" },
  { label: "Contatti", href: "/contatti" },
] as const;

/* ── Icone SVG Inline ─────────────────────────────────── */
const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

/* ── Contatti e Social ────────────────────────────────── */
const CONTACT_LINKS = [
  { label: "Facebook", href: "https://facebook.com", icon: <FacebookIcon /> },
  { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon /> },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        bg-[#040204]
        border-t border-oro-lusso-400/10
      "
      role="contentinfo"
      aria-label="Footer"
    >
      {/* ── Alone dorato sottilissimo in alto — continuità con la sezione precedente */}
      <div
        className="
          pointer-events-none absolute top-0 left-1/2 -translate-x-1/2
          w-[400px] h-px
          bg-gradient-to-r from-transparent via-oro-lusso-400/30 to-transparent
        "
        aria-hidden="true"
      />

      {/* ── Contenuto principale ───────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-12">

        {/* ── RIGA SUPERIORE: Brand centrato + navigazione rapida ── */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-10">

          {/* Blocco brand / firma autore */}
          <div className="flex flex-col gap-3 items-center md:items-start">
            {/* Nome in Serif — piccolo, raffinato */}
            <span className="font-serif text-sm tracking-[0.18em] text-oro-lusso-200/70">
              Beppe Cirianni
            </span>

            {/* Sottotitolo brand */}
            <span
              className="
                font-sans text-[10px] uppercase tracking-[0.3em]
                text-white/20 font-light
              "
            >
              Delitti Con Diletto
            </span>

            {/* Separatore decorativo brevissimo */}
            <div className="h-px w-8 bg-oro-lusso-400/30 mt-1" aria-hidden="true" />
          </div>

          {/* Navigazione rapida */}
          <nav aria-label="Navigazione rapida footer">
            <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="
                      font-sans text-xs font-light uppercase tracking-[0.15em]
                      text-white/30
                      hover:text-oro-lusso-300/80
                      transition-colors duration-300
                    "
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social e contatti */}
          <div className="flex flex-row items-center md:justify-end gap-6">
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-white/30 hover:text-oro-lusso-400
                  transition-colors duration-300 transform hover:scale-110
                "
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>

        {/* ── Divisore centrale ─────────────────────────────────── */}
        <div
          className="h-px bg-gradient-to-r from-transparent via-white/8 to-transparent mb-8"
          aria-hidden="true"
        />

        {/* ── RIGA INFERIORE ────────────── */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4 text-center lg:text-left">
          
          {/* Copyright (Sinistra) */}
          <div className="flex-1">
            <p className="font-sans text-[11px] font-light text-white/20 tracking-wide whitespace-nowrap">
              &copy; {year} Beppe Cirianni. Tutti i diritti riservati.
            </p>
          </div>

          {/* Credits (Centro - Più visibile e sempre su una riga) */}
          <div className="flex-shrink-0">
            <p className="font-sans text-[11px] md:text-xs font-medium text-oro-lusso-400/70 tracking-[0.05em] whitespace-nowrap">
              Sito ideato e costruito da Aurex Marketing Agency srls
            </p>
          </div>

          {/* Link legali (Destra) */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <nav aria-label="Link legali">
              <ul className="flex flex-wrap justify-center lg:justify-end gap-x-5 gap-y-1">
                {LEGAL_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="
                        font-sans text-[10px] font-light uppercase tracking-[0.15em]
                        text-white/18
                        hover:text-white/45
                        transition-colors duration-300
                      "
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

      </div>
    </footer>
  );
}
