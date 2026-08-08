"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

/**
 * AboutPreview — Sezione "Chi Sono" della Home Page
 *
 * Layout asimmetrico 50/50 su desktop (testo a sinistra, immagine a destra).
 * Su mobile collassa in colonna singola con immagine sopra.
 * Client Component per le animazioni Framer Motion.
 */
export default function AboutPreview() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-gradient-to-br from-[#2a0710] via-teatro-bordeaux-950 to-[#1a0408]
        py-28 px-6 md:px-12 lg:px-24
        border-t border-teatro-bordeaux-800/20
      "
    >
      {/* Ornamento decorativo di sfondo — cerchio dorato sfumato */}
      <div
        className="
          pointer-events-none absolute -top-32 -right-32
          w-[500px] h-[500px] rounded-full
          bg-oro-lusso-500/5 blur-[120px]
        "
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/*
         * GRID ASIMMETRICO
         * Desktop: 2 colonne uguali con gap generoso.
         * Mobile: colonna singola, immagine prima (order-first).
         */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── COLONNA SINISTRA — Contenuto testuale ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex flex-col space-y-8 order-2 lg:order-1"
          >
            {/* Etichetta soprattitolo */}
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-oro-lusso-400/70">
              L&apos;Autore
            </span>

            {/* Titolo principale in font Serif */}
            <div className="space-y-3">
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-oro-lusso-100 leading-tight">
                Dietro
                <br />
                <em className="text-oro-lusso-400">le Quinte</em>
              </h2>

              {/* Separatore dorato */}
              <div className="h-px w-16 bg-gradient-to-r from-oro-lusso-400 to-transparent" />
            </div>

            {/* Testo biografico placeholder */}
            <p className="font-sans font-light text-base md:text-lg text-teatro-bordeaux-100/75 leading-relaxed max-w-lg">
              Con un solido passato militare alle spalle che ne ha forgiato il rigore e il pensiero strategico, oggi è un creativo poliedrico, autore e regista. Fondatore della compagnia Delitti con Diletto, vanta una lunga esperienza nell&apos;ideazione di cene con delitto in tutta Italia, trasformando il pubblico nel vero protagonista. Da questa vocazione per l&apos;intrattenimento immersivo nasce il suo progetto editoriale I casi del commissario Manga Nello. Pioniere del &quot;Romanzo Teatrale e Giallo Interattivo&quot;, unisce l&apos;estro dell&apos;attore, la precisione tattica del militare e il talento dello scrittore per creare opere uniche: non semplici letture, ma autentiche sfide d&apos;astuzia da vivere in prima persona.
            </p>



            {/* CTA — Bottone minimalista con solo bordo */}
            <div className="pt-4">
              <Link
                href="/chi-siamo"
                className="
                  group inline-flex items-center gap-3
                  border border-oro-lusso-400/50 hover:border-oro-lusso-400
                  text-oro-lusso-300 hover:text-oro-lusso-100
                  font-sans text-xs uppercase tracking-[0.2em] font-medium
                  px-8 py-4
                  transition-all duration-400 ease-out
                  hover:bg-oro-lusso-400/5
                "
              >
                Leggi la biografia
                {/* Freccia animata */}
                <span
                  className="
                    inline-block translate-x-0 group-hover:translate-x-1.5
                    transition-transform duration-300 ease-out
                    text-oro-lusso-400
                  "
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
            </div>
          </motion.div>

          {/* ── COLONNA DESTRA — Elemento visivo / Placeholder foto ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="flex justify-center lg:justify-end order-1 lg:order-2"
          >
            {/* Contenitore immagine con effetti visivi */}
            <div className="relative group">

              {/* Alone dorato di sfondo — visibile all'hover */}
              <div
                className="
                  absolute -inset-3 rounded-lg
                  bg-gradient-to-br from-oro-lusso-400/10 via-transparent to-teatro-bordeaux-700/10
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-700 ease-out blur-sm
                "
                aria-hidden="true"
              />

              {/* Cornice principale dell'immagine */}
              <div
                className="
                  relative w-72 h-96 md:w-80 md:h-[440px]
                  rounded-sm overflow-hidden
                  shadow-[0_20px_60px_rgba(0,0,0,0.7)]
                  border border-teatro-bordeaux-700/40
                  group-hover:border-oro-lusso-400/20
                  transition-all duration-500
                "
              >
                {/* Immagine dell'autore */}
                <div className="w-full h-full relative">
                  <Image
                    src="/beppe/beppe 1.jpg"
                    alt="Beppe Cirianni, Autore e Regista"
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 768px) 288px, 320px"
                  />
                  {/* Overlay per uniformare i toni con il sito */}
                  <div
                    className="absolute inset-0 bg-teatro-bordeaux-900/10 mix-blend-multiply pointer-events-none"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Cornice decorativa offset — effetto layered */}
              <div
                className="
                  absolute -bottom-3 -right-3 w-full h-full
                  border border-oro-lusso-400/15 rounded-sm
                  pointer-events-none
                "
                aria-hidden="true"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
