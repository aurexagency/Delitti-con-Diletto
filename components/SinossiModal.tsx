"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ─────────────────────────────────────────────────────────
   TIPI
───────────────────────────────────────────────────────── */

interface SinossiModalProps {
  /** Testo della sinossi da visualizzare nel modale */
  children: React.ReactNode;
}

/* ─────────────────────────────────────────────────────────
   VARIANTI ANIMAZIONE
───────────────────────────────────────────────────────── */

/* (Le varianti sono state spostate inline nel componente) */

/* ─────────────────────────────────────────────────────────
   COMPONENTE
───────────────────────────────────────────────────────── */

export default function SinossiModal({ children }: SinossiModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Assicuriamoci che il portal venga renderizzato solo lato client
  useEffect(() => {
    setMounted(true);
  }, []);

  const open  = () => setIsOpen(true);
  const close = () => setIsOpen(false);

  return (
    <>
      {/* ── Bottone trigger ── */}
      <button
        onClick={open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="
          inline-flex items-center gap-2 px-7 py-3
          bg-[#f6bb09] text-[#1a0507]
          font-serif text-sm tracking-[0.25em] uppercase font-semibold
          rounded-sm shadow-[0_4px_20px_rgba(246,187,9,0.25)]
          transition-all duration-300 ease-out
          hover:bg-[#ffd54f] hover:shadow-[0_6px_30px_rgba(246,187,9,0.40)]
          hover:scale-[1.03] active:scale-[0.98]
          select-none
        "
      >
        {/* Icona libro */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="opacity-70"
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
        Sinossi
      </button>

      {/* ── Modale (tramite Portal per sfuggire allo Stacking Context) ── */}
      {mounted && createPortal(
        <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop sfocato */}
            <motion.div
              key="backdrop"
              role="presentation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              onClick={close}
              className="
                fixed inset-0 z-50
                bg-black/70 backdrop-blur-sm
              "
            />

            {/* Dialog */}
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Sinossi del libro"
              className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
            >
              <motion.div
                key="modal"
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="
                  relative pointer-events-auto
                  w-full max-w-2xl max-h-[85vh] overflow-y-auto
                  bg-[#110607] border border-[#2a0a10]
                  rounded-sm shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_50px_rgba(246,187,9,0.05)]
                "
              >
                {/* Angoli decorativi dorati */}
                <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#c59507]/50 pointer-events-none" />
                <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#c59507]/50 pointer-events-none" />
                <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#c59507]/50 pointer-events-none" />
                <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#c59507]/50 pointer-events-none" />

                {/* Header modale */}
                <div className="flex items-center justify-between px-8 pt-8 pb-5 border-b border-[#2a0a10]">
                  <div className="flex items-center gap-4">
                    <div className="w-6 h-px bg-gradient-to-r from-transparent to-[#c59507]/60" />
                    <p className="font-serif text-[10px] tracking-[0.45em] uppercase text-[#c59507] opacity-80">
                      Il Delitto del Dragone
                    </p>
                  </div>
                  {/* Bottone chiusura */}
                  <button
                    onClick={close}
                    aria-label="Chiudi la sinossi"
                    className="
                      flex items-center justify-center
                      w-8 h-8 rounded-sm
                      border border-[#2a0a10] text-[#fef8e6]/30
                      hover:border-[#c59507]/40 hover:text-[#c59507]
                      transition-all duration-200
                    "
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </button>
                </div>

                {/* Corpo */}
                <div className="px-8 py-8">
                  {/* Virgolette decorative */}
                  <div className="font-serif text-6xl text-[#c59507]/15 leading-none mb-4 select-none">
                    &ldquo;
                  </div>

                  {/* Titolo sezione */}
                  <h2 className="
                    font-serif text-2xl md:text-3xl font-light
                    tracking-[0.2em] uppercase text-[#fef8e6]
                    mb-6
                  ">
                    Sinossi
                  </h2>
                  <div className="w-10 h-px bg-gradient-to-r from-[#c59507]/60 to-transparent mb-8" />

                  {/* Contenuto passato come prop */}
                  <div className="
                    font-sans text-base text-[#fef8e6]/75
                    leading-[2] font-light space-y-6
                  ">
                    {children}
                  </div>

                  {/* Virgolette chiusura */}
                  <div className="font-serif text-6xl text-[#c59507]/15 leading-none mt-6 text-right select-none">
                    &rdquo;
                  </div>
                </div>

                {/* Footer modale */}
                <div className="px-8 pb-8 flex justify-center">
                  <button
                    onClick={close}
                    className="
                      px-8 py-3
                      border border-[#c59507]/30 text-[#c59507]/70
                      font-serif text-xs tracking-[0.3em] uppercase
                      rounded-sm transition-all duration-300
                      hover:border-[#c59507]/60 hover:text-[#c59507]
                      hover:bg-[#c59507]/5
                    "
                  >
                    Chiudi
                  </button>
                </div>
              </motion.div>
            </div>
          </>
        )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
