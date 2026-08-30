"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

/* ─────────────────────────────────────────────────────────
   DATI MOCK
───────────────────────────────────────────────────────── */
export const SHOWS = [
  {
    id: "s1",
    title: "Matrimonio con Delitto",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/Matrimonio con Delitto.jpg"
  },
  {
    id: "s2",
    title: "Chi Muore Esce Dalla Casa",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/chi muore esce dalla casa.jpg"
  },
  {
    id: "s3",
    title: "Delitto da coppa C",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/delitto di coppa.jpg"
  },
  {
    id: "s4",
    title: "Delitto Nel Monastero",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/delitto nel monastero.jpg"
  },
  {
    id: "s5",
    title: "Eclissi al Glamping Il Sole",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/eclissi al glamping il sole.jpg"
  },
  {
    id: "s6",
    title: "Il Codice del Silenzio",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il codice del silenzio.jpg"
  },
  {
    id: "s7",
    title: "Il Delitto dei Dannati",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il delitto dei dannati .jpg"
  },
  {
    id: "s8",
    title: "Il Delitto del Dragone",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il delitto del dragone.jpg"
  },
  {
    id: "s9",
    title: "Il Delitto del Ninja Nero",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il delitto del ninja nero .jpg"
  },
  {
    id: "s10",
    title: "Il Delitto della Montagna Sacra",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il delitto della montagna sacra.jpg"
  },
  {
    id: "s11",
    title: "Il Retrogusto dell'Odio",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/il retrogusto dell'odio.jpg"
  },
  {
    id: "s12",
    title: "L'Ultima Sfilata",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/l'ultima sfilata .jpg"
  },
  {
    id: "s13",
    title: "L'Ultimo Ballo",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/l'ultimo ballo .jpg"
  },
  {
    id: "s14",
    title: "Un Delitto Gourmet",
    category: "Cena con Delitto",
    description: "",
    imageUrl: "/spettacoli/un delitto gourmet.jpg"
  }
];

export default function ShowsSlider({ limit }: { limit?: number }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - scrollContainerRef.current.offsetLeft;
    scrollLeft.current = scrollContainerRef.current.scrollLeft;
    scrollContainerRef.current.style.scrollSnapType = "none";
    scrollContainerRef.current.style.cursor = "grabbing";
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.scrollSnapType = "x mandatory";
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.scrollSnapType = "x mandatory";
      scrollContainerRef.current.style.cursor = "grab";
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollContainerRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollContainerRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Moltiplicatore velocità scorrimento
    scrollContainerRef.current.scrollLeft = scrollLeft.current - walk;
  };

  return (
    <div 
      ref={scrollContainerRef}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
      className="flex overflow-x-auto gap-6 lg:gap-8 pb-12 snap-x snap-mandatory [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-oro-lusso-500/20 hover:[&::-webkit-scrollbar-thumb]:bg-oro-lusso-500/50 [&::-webkit-scrollbar-thumb]:rounded-full -mx-6 px-6 lg:-mx-0 lg:px-0 select-none cursor-grab"
    >
      {(limit ? SHOWS.slice(0, limit) : SHOWS).map((show, index) => (
        <motion.div
          key={show.id}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="snap-start flex-none w-[85vw] sm:w-[350px] lg:w-[400px] group relative flex flex-col h-full bg-[#111] border border-white/5 overflow-hidden hover:border-oro-lusso-500/30 transition-colors duration-500 pointer-events-none"
        >
          {/* Immagine / Placeholder */}
          <div className="relative h-64 w-full overflow-hidden bg-[#1a0b12] pointer-events-auto">
            {show.imageUrl && (
              <Image 
                src={show.imageUrl} 
                alt={show.title} 
                fill 
                draggable={false}
                className="object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" 
              />
            )}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>

          {/* Contenuto Card */}
          <div className="flex flex-col flex-1 p-8">
            <span className="text-oro-lusso-400 text-[10px] uppercase tracking-[0.2em] mb-3">
              {show.category}
            </span>
            
            <h3 className="font-serif text-2xl text-[#fef8e6] mb-4 group-hover:text-oro-lusso-100 transition-colors">
              {show.title}
            </h3>
            
            <p className="font-sans text-sm text-white/50 leading-relaxed mb-8 flex-1">
              {show.description}
            </p>

            {/* Footer fittizio della card */}
            <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
              <span className="font-serif italic text-white/30 text-sm">Beppe Cirianni</span>
              <span className="text-white/20 text-xl font-light">+</span>
            </div>
          </div>
          
          {/* Bordo animato inferiore */}
          <div className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-oro-lusso-600 to-oro-lusso-400 w-0 group-hover:w-full transition-all duration-700 ease-out" />
        </motion.div>
      ))}
    </div>
  );
}
