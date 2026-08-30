"use client";

import Link from "next/link";
import { motion } from "framer-motion";

interface Book {
  id: string;
  title: string;
  year: string;
  description: string;
  coverUrl: string;
  href: string;
}

const BOOKS: Book[] = [
  {
    id: "2",
    title: "IL DELITTO DEL DRAGONE",
    year: "2026",
    description: "Una cena di gala finita in tragedia. Il colpevole si nasconde tra gli invitati.\nScopri l'assassino!",
    coverUrl: "/copertine%20libri/il%20delitto%20del%20dragone.jpg",
    href: "/libri-attivi/il-delitto-del-dragone",
  },
];

export default function ActiveBooks() {
  return (
    <section className="relative bg-teatro-bordeaux-950 py-24 px-6 md:px-12 lg:px-24 border-t border-teatro-bordeaux-900/20">
      <div className="max-w-7xl mx-auto">
        
        {/* Intestazione Sezione */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light tracking-wide text-oro-lusso-100">
            Libri Interattivi
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-oro-lusso-400 to-transparent mx-auto" />
          <p className="font-sans text-xs uppercase tracking-[0.25em] text-teatro-bordeaux-300">
            Romanzi & indagini su carta
          </p>
        </div>

        {/* Griglia dei Libri */}
        <div className="flex flex-wrap justify-center gap-12 lg:gap-16">
          {BOOKS.map((book, index) => (
            <motion.div
              key={book.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
            >
              <Link
                href={book.href}
                className="group flex flex-col items-center text-center space-y-6 max-w-sm cursor-pointer"
              >
                {/* Copertina Libro */}
                <div className="relative w-60 h-auto overflow-hidden rounded-sm shadow-[0_15px_35px_rgba(0,0,0,0.6)] transition-all duration-500 ease-out group-hover:scale-[1.03] group-hover:shadow-[0_20px_50px_rgba(246,187,9,0.12)] bg-black border border-teatro-bordeaux-800/40">
                  <img
                    src={book.coverUrl}
                    alt={book.title}
                    className="w-full h-auto opacity-75 group-hover:opacity-95 transition-opacity duration-500"
                    loading="lazy"
                  />
                  {/* Effetto luce ombreggiata sopra il libro */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10 pointer-events-none" />
                </div>

                {/* Dettagli Libro */}
                <div className="space-y-2 px-4 flex flex-col items-center">
                  <span className="font-sans text-xs tracking-wider text-oro-lusso-400/80 font-medium">
                    {book.year}
                  </span>
                  <h3 className="font-serif text-2xl font-light text-oro-lusso-100 leading-tight group-hover:text-oro-lusso-300 transition-colors duration-300">
                    {book.title}
                  </h3>
                  <p className="font-sans text-sm text-teatro-bordeaux-100/75 font-light leading-relaxed whitespace-pre-line pb-2">
                    {book.description}
                  </p>
                  
                  <span className="inline-block mt-4 px-6 py-2.5 border border-oro-lusso-400/50 rounded-sm text-oro-lusso-300 font-sans text-xs tracking-[0.15em] uppercase group-hover:bg-oro-lusso-400/10 group-hover:border-oro-lusso-400 transition-all duration-300">
                    Entra nel libro
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
