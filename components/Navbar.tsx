"use client";

/**
 * Navbar — Delitti Con Diletto
 *
 * Client Component: usa `useEffect` per rilevare lo scroll e
 * applicare l'effetto glassmorphism dinamico.
 *
 * Design:
 * - Sticky top-0, z-50
 * - Sfondo trasparente → glassmorphism (blur + semitrasparente) allo scroll
 * - Logo (serif Cormorant) a sinistra, link di navigazione a destra
 * - Link con underline animato e colore oro allo hover
 * - Animazione d'ingresso con Framer Motion (fade + slide dall'alto)
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

/* ── Voci di navigazione ─────────────────────────────────── */
const navLinks = [
  { label: "Home",         href: "/" },
  { label: "Chi Sono",    href: "/chi-siamo" },
  { label: "Libri", href: "/libri-attivi" },
  { label: "Spettacoli",   href: "/spettacoli" },
  { label: "Contatti",     href: "/contatti" },
];

/* ── Varianti animazione Framer Motion ───────────────────── */
const navVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.07, duration: 0.45, ease: "easeOut" as const },
  }),
};

/* ── Componente ──────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  /* Rileva lo scroll per attivare il glassmorphism */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "transition-all duration-500 ease-out",
        scrolled
          ? /* glassmorphism attivo */
            "bg-[#0C0A09]/80 backdrop-blur-md border-b border-[#2A2520]/60 shadow-[0_1px_24px_rgba(0,0,0,0.4)]"
          : /* trasparente iniziale */
            "bg-transparent border-b border-transparent",
      ].join(" ")}
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between"
        aria-label="Navigazione principale"
      >
        {/* ── Logo ── */}
        <Link
          href="/"
          className="group flex flex-col leading-none select-none"
          aria-label="Torna alla Home"
        >
          <span
            className={[
              "font-serif text-[1.35rem] font-semibold italic tracking-wide",
              "text-[#F5F0E8] group-hover:text-[#C9A84C]",
              "transition-colors duration-300",
            ].join(" ")}
          >
            Delitti Con Diletto
          </span>
          {/* Sottotitolo micro */}
          <span className="font-sans text-[0.6rem] font-light tracking-[0.2em] uppercase text-[#8A7F72] group-hover:text-[#C9A84C]/70 transition-colors duration-300">
            Beppe Cirianni
          </span>
        </Link>

        {/* ── Link Desktop ── */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link, i) => {
            const isActive = pathname === link.href;
            return (
              <motion.li
                key={link.href}
                custom={i}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={link.href}
                  id={`nav-${link.href.replace("/", "") || "home"}`}
                  className={[
                    "relative font-sans text-sm font-medium tracking-wide",
                    "transition-colors duration-300",
                    "after:absolute after:bottom-[-3px] after:left-0 after:h-px after:bg-[#C9A84C]",
                    "after:transition-all after:duration-300 after:ease-out",
                    isActive
                      ? "text-[#C9A84C] after:w-full"
                      : "text-[#B5ADA4] hover:text-[#F5F0E8] after:w-0 hover:after:w-full",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </motion.li>
            );
          })}
        </ul>

        {/* ── CTA Desktop: Contatti ── */}
        <div className="hidden md:block">
          <Link
            href="/contatti"
            id="nav-cta-contatti"
            className={[
              "font-sans text-xs font-medium tracking-[0.12em] uppercase",
              "px-5 py-2.5 rounded-sm",
              "border border-[#C9A84C]/50 text-[#C9A84C]",
              "hover:bg-[#C9A84C] hover:text-[#0C0A09]",
              "transition-all duration-300 ease-out",
            ].join(" ")}
          >
            Contattami
          </Link>
        </div>

        {/* ── Hamburger Mobile ── */}
        <button
          id="nav-mobile-toggle"
          className="md:hidden flex flex-col gap-1.5 p-2 group"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
        >
          <span
            className={[
              "block h-px w-6 bg-[#B5ADA4] group-hover:bg-[#C9A84C]",
              "transition-all duration-300 origin-center",
              menuOpen ? "rotate-45 translate-y-[5px]" : "",
            ].join(" ")}
          />
          <span
            className={[
              "block h-px w-6 bg-[#B5ADA4] group-hover:bg-[#C9A84C]",
              "transition-all duration-300",
              menuOpen ? "opacity-0 scale-x-0" : "",
            ].join(" ")}
          />
          <span
            className={[
              "block h-px w-6 bg-[#B5ADA4] group-hover:bg-[#C9A84C]",
              "transition-all duration-300 origin-center",
              menuOpen ? "-rotate-45 -translate-y-[10px]" : "",
            ].join(" ")}
          />
        </button>
      </nav>

      {/* ── Menu Mobile Dropdown ── */}
      <motion.div
        initial={false}
        animate={menuOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className="overflow-hidden md:hidden bg-[#0C0A09]/95 backdrop-blur-md border-b border-[#2A2520]/60"
      >
        <ul className="flex flex-col px-6 py-4 gap-1" role="list">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={[
                    "block font-sans text-sm font-medium tracking-wide py-3",
                    "border-b border-[#2A2520]/40 last:border-0",
                    "transition-colors duration-200",
                    isActive
                      ? "text-[#C9A84C]"
                      : "text-[#B5ADA4] hover:text-[#F5F0E8]",
                  ].join(" ")}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          {/* CTA mobile */}
          <li className="pt-3">
            <Link
              href="/contatti"
              onClick={() => setMenuOpen(false)}
              className={[
                "block text-center font-sans text-xs font-medium tracking-[0.12em] uppercase",
                "px-5 py-3 rounded-sm",
                "border border-[#C9A84C]/50 text-[#C9A84C]",
                "hover:bg-[#C9A84C] hover:text-[#0C0A09]",
                "transition-all duration-300",
              ].join(" ")}
            >
              Contattami
            </Link>
          </li>
        </ul>
      </motion.div>
    </motion.header>
  );
}
