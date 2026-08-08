"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ShowsSlider from "./ShowsSlider";

export default function TheatricalShows() {
  return (
    <section className="relative bg-[#080808] py-28 px-6 overflow-hidden">
      {/* Sfondo ornamentale */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] bg-oro-lusso-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"
        aria-hidden="true"
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Intestazione */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <span className="block h-px w-12 bg-oro-lusso-500/50" />
              <span className="text-oro-lusso-500 text-xs tracking-[0.3em] uppercase font-sans">
                Esperienze Investigative
              </span>
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-light tracking-wide text-[#fef8e6] leading-tight">
              Cene Con Delitto
            </h2>
            <p className="font-sans text-white/50 text-base md:text-lg tracking-wide max-w-md">
              Dalla cena con delitto al Librio interattivo: storie interattive dove il pubblico diventa protagonista dell'indagine.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, opacity: 0 }}
            whileInView={{ opacity: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Link
              href="/spettacoli"
              className="group inline-flex items-center gap-4 text-oro-lusso-400 font-sans uppercase tracking-widest text-xs font-medium hover:text-oro-lusso-300 transition-colors"
            >
              <span className="border-b border-oro-lusso-400/30 group-hover:border-oro-lusso-300 transition-colors pb-1">
                Scopri tutto il portfolio
              </span>
              <span className="text-lg transition-transform group-hover:translate-x-2">→</span>
            </Link>
          </motion.div>
        </div>

        {/* Griglia Spettacoli a scorrimento orizzontale (Limitata a 6 in Home) */}
        <ShowsSlider limit={6} />
      </div>
    </section>
  );
}

