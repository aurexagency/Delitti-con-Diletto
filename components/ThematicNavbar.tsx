"use client";

/**
 * ThematicNavbar — Delitti Con Diletto
 *
 * Barra di navigazione che utilizza l'immagine reale della spada fornita (/spada-navbar 2.png).
 *
 * Struttura Desktop:
 *  - Immagine di sfondo posizionata in centro con object-contain.
 *  - Link fluttuanti sopra la parte metallica della lama (absolute positioning).
 *
 * Struttura Mobile:
 *  - Il pugnale viene nascosto, resta un pulsante "Sigillo dorato" in alto a destra.
 *  - Cliccando, si apre un menu drawer/overlay a tutto schermo color bordeaux scuro.
 */

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const NAV_LINKS = [
  { label: "Home",       href: "/" },
  { label: "Chi Siamo",  href: "/chi-siamo" },
  { label: "Libri",      href: "/libri-attivi" },
  { label: "Spettacoli", href: "/spettacoli" },
  { label: "Contatti",   href: "/contatti" },
];

export default function ThematicNavbar() {
  const pathname = usePathname();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Blocca lo scroll della pagina se il menu mobile è aperto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* =========================================================================
          NAVBAR DESKTOP (Spada Reale Fluttuante)
          ========================================================================= */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
        // L'altezza md:h-[110px] sostituisce il typo md:h-[1100px] per evitare che copra l'intero schermo.
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1100px] h-[90px] md:h-[110px] hidden md:flex items-center justify-center pointer-events-none"
      >
        {/* L'IMMAGINE REALE DELLA SPADA */}
        <div className="absolute inset-0 w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.85)] pointer-events-none">
          <Image
            src="/spada-navbar%202.png"
            alt="Spada Delitti Con Diletto"
            fill
            sizes="(max-width: 1100px) 95vw, 1100px"
            style={{ objectFit: "contain" }}
            priority
          />
        </div>

        {/* L'AREA INTERATTIVA SULLA LAMA METALLICA */}
        {/* Se i link non coincidono con la lama dell'immagine, modifica left-[22%] o right-[4%] */}
        <div className="absolute left-[22%] right-[4%] top-1/2 -translate-y-1/2 h-full flex items-center justify-around px-4 pointer-events-auto">
          {NAV_LINKS.map((link) => {
            const isActive  = pathname === link.href;
            const isHovered = hoveredLink === link.href;
            
            return (
              <div
                key={link.href}
                className="relative flex flex-col items-center justify-center h-full group"
                onMouseEnter={() => setHoveredLink(link.href)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                <Link href={link.href} aria-current={isActive ? "page" : undefined}>
                  <motion.span
                    className="relative block font-serif text-xs md:text-sm font-semibold tracking-widest uppercase cursor-pointer select-none transition-colors duration-300 z-10"
                    style={{
                      // Oro per default o quando attivo
                      color: isActive || isHovered ? "#fff" : "#f6bb09",
                      // Text-shadow forte per garantire un contrasto assoluto contro il metallo della lama fotografata
                      textShadow: "0 2px 8px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,1)"
                    }}
                    animate={{
                      scale: isHovered ? 1.05 : 1,
                      textShadow: isHovered 
                        ? "0 2px 8px rgba(0,0,0,0.9), 0 0 15px rgba(246,187,9,0.8)" 
                        : "0 2px 8px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,1)",
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}

                    {/* Scia fendente all'hover (Rosso Sangue) */}
                    {!isActive && isHovered && (
                      <motion.span
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] block bg-[#d92650]"
                        style={{ originX: 0, boxShadow: "0 0 8px rgba(217,38,80,0.9)" }}
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        exit={{ scaleX: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      />
                    )}

                    {/* Indicatore attivo (Oro) */}
                    {isActive && (
                      <motion.span
                        className="absolute -bottom-1.5 left-0 right-0 h-[2px] block bg-[#f6bb09]"
                        style={{ boxShadow: "0 0 8px rgba(246,187,9,0.8)" }}
                        layoutId="active-sword-nav"
                      />
                    )}
                  </motion.span>
                </Link>
              </div>
            );
          })}
        </div>
      </motion.nav>

      {/* =========================================================================
          NAVBAR MOBILE (SIGILLO DORATO & DRAWER BORDEAUX)
          ========================================================================= */}
      
      {/* Bottone Fluttuante Mobile */}
      <motion.div 
        className="md:hidden fixed top-6 right-6 z-50 pointer-events-auto"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
      >
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#5c1020] to-[#390a15] rounded-full border border-[#f6bb09]/50 shadow-[0_8px_20px_rgba(0,0,0,0.8)] focus:outline-none overflow-hidden relative group"
        >
          <motion.div 
            animate={{ rotate: isMobileMenuOpen ? 45 : 0 }}
            className="relative z-10 w-5 h-5 flex items-center justify-center"
          >
            {isMobileMenuOpen ? (
              // Icona X (Chiusura dorata)
              <>
                <div className="absolute w-full h-[2px] bg-[#f6bb09] shadow-[0_0_8px_#f6bb09] rounded-full" />
                <div className="absolute h-full w-[2px] bg-[#f6bb09] shadow-[0_0_8px_#f6bb09] rounded-full" />
              </>
            ) : (
              // Gioiello Dorato (Apertura)
              <div className="w-4 h-4 rounded-full bg-[#f6bb09] shadow-[0_0_12px_#f6bb09] border border-[#ffdf73]" />
            )}
          </motion.div>
        </button>
      </motion.div>

      {/* Overlay Menu Mobile (Drawer) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1a050a]/95 flex flex-col items-center justify-center md:hidden pointer-events-auto"
          >
            {/* Logo Mobile */}
            <div className="mb-12 flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-[#f6bb09] shadow-[0_0_8px_#f6bb09] mb-4" />
              <span className="font-serif text-[#f6bb09] text-xl font-bold tracking-[0.25em] text-center px-4">
                DELITTI CON DILETTO
              </span>
            </div>

            {/* Link Mobile */}
            <div className="flex flex-col items-center gap-8">
              {NAV_LINKS.map((link, index) => {
                const isActive = pathname === link.href;

                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`relative font-serif text-2xl font-bold tracking-[0.25em] uppercase transition-colors duration-300
                        ${isActive ? "text-[#f6bb09]" : "text-amber-100/70 hover:text-white"}`}
                      style={{ textShadow: isActive ? "0 0 15px rgba(246,187,9,0.6)" : "none" }}
                    >
                      {link.label}
                      
                      {isActive && (
                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-[#f6bb09] rounded-full shadow-[0_0_8px_#f6bb09]" />
                      )}
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
