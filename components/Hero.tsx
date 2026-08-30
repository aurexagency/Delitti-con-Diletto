"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 89;

// Funzione helper per ottenere il percorso dell'immagine
const getImagePath = (index: number) => {
  const paddedIndex = index.toString().padStart(3, "0");
  return encodeURI(`/hero-frame 3/hero-frame 3_${paddedIndex}.webp`);
};

// Soglie di scroll per la scomparsa del testo, calcolate sullo stesso sistema del canvas
// frame 6 → scrollFraction = (6/89) * 0.8 ≈ 0.0539
// frame 7 → scrollFraction = (7/89) * 0.8 ≈ 0.0629
const TEXT_FADE_START = (6 / 89) * 0.8;
const TEXT_FADE_END   = (7 / 89) * 0.8;

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Opacità del text overlay, guidata dallo stesso getScrollFraction() del canvas
  const [overlayOpacity, setOverlayOpacity] = useState(1);
  const [overlayY, setOverlayY] = useState(0); // in px

  // useScroll e useTransform rimangono solo per la firma Beppe (non per il testo iniziale)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calcolo per l'apparizione della firma:
  // L'animazione video ora si esaurisce quando scrollYProgress raggiunge 0.8
  // Il frame 84 corrisponde a circa (84/89) * 0.8 = 0.755 dello scroll totale
  // Il frame 85 corrisponde a circa (85/89) * 0.8 = 0.764 dello scroll totale
  const beppeOpacity = useTransform(
    scrollYProgress,
    [0.755, 0.77],
    [0, 1]
  );
  const beppeScale = useTransform(
    scrollYProgress,
    [0.75, 1],
    [0.9, 1.05]
  );

  // 1. Precaricamento delle immagini
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getImagePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // 2. e 3. Gestione del canvas e dell'animazione allo scroll
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || images.length === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Funzione per disegnare l'immagine estendendola a tutto schermo (object-fit: cover) mantenendo il 16:9
    const drawImage = (img: HTMLImageElement) => {
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imageRatio = img.width / img.height;
      const canvasRatio = canvasWidth / canvasHeight;
      let drawWidth = canvasWidth;
      let drawHeight = canvasHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (imageRatio > canvasRatio) {
        drawWidth = canvasHeight * imageRatio;
        offsetX = (canvasWidth - drawWidth) / 2;
      } else {
        drawHeight = canvasWidth / imageRatio;
        offsetY = (canvasHeight - drawHeight) / 2;
      }

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const scrollFraction = getScrollFraction();
      const animationProgress = Math.min(scrollFraction / 0.8, 1);
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.floor(animationProgress * FRAME_COUNT))
      );
      drawImage(images[frameIndex]);
    };

    const getScrollFraction = () => {
      const { top, height } = container.getBoundingClientRect();
      const scrollableHeight = height - window.innerHeight;
      const fraction = -top / scrollableHeight;
      return Math.min(Math.max(fraction, 0), 1);
    };

    // Calcola e aggiorna l'opacità del text overlay in sync con i frame
    const updateTextOverlay = (scrollFraction: number) => {
      const progress = Math.min(
        1,
        Math.max(0, (scrollFraction - TEXT_FADE_START) / (TEXT_FADE_END - TEXT_FADE_START))
      );
      setOverlayOpacity(1 - progress);
      setOverlayY(-progress * 20); // -20px max
    };

    const handleScroll = () => {
      requestAnimationFrame(() => {
        const scrollFraction = getScrollFraction();
        // L'animazione video arriva all'ultimo frame quando lo scroll è all'80%
        const animationProgress = Math.min(scrollFraction / 0.8, 1);
        const frameIndex = Math.min(
          FRAME_COUNT - 1,
          Math.max(0, Math.floor(animationProgress * FRAME_COUNT))
        );
        drawImage(images[frameIndex]);
        updateTextOverlay(scrollFraction);
      });
    };

    handleResize();
    updateTextOverlay(getScrollFraction());
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [images]);

  return (
    // Altezza aumentata a 400vh per dare alla fine dell'animazione molto respiro
    <section ref={containerRef} className="relative w-full h-[400vh] bg-black">
      {/* Contenitore Sticky per il Canvas e la UI */}
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        
        {/* Livello Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0"
        />

        {/* Overlay sfumato per migliorare la leggibilità del testo sul canvas */}
        <div className="absolute inset-0 z-0 bg-black/40 pointer-events-none" />

        {/* Livello UI iniziale — Text Overlay */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pointer-events-none gap-6"
          style={{ opacity: overlayOpacity, y: overlayY }}
        >
          {/* H1 Principale */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-center leading-tight tracking-wide drop-shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #c9a84c 0%, #f0d080 40%, #c9a84c 70%, #a07830 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              filter: "drop-shadow(0 2px 12px rgba(201,168,76,0.35))",
            }}
          >
            Delitti Con Diletto
          </motion.h1>

          {/* Divisore decorativo */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.9, ease: "easeOut" }}
            className="w-24 h-px"
            style={{ background: "linear-gradient(90deg, transparent, #c9a84c, transparent)" }}
          />

          {/* Sottotitolo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
            className="font-sans text-xs md:text-sm tracking-[0.45em] uppercase text-center"
            style={{ color: "#d4b76a", letterSpacing: "0.45em" }}
          >
            Apri il Sipario
          </motion.p>

          {/* Indicatore Scroll con bounce */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.6, ease: "easeOut" }}
            className="absolute bottom-24 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            {/* Freccia su */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg
                width="18"
                height="24"
                viewBox="0 0 18 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M9 22 L9 6 M3 11 L9 5 L15 11"
                  stroke="#c9a84c"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <span
              className="font-sans text-[10px] tracking-[0.35em] uppercase"
              style={{ color: "#a89060" }}
            >
              Scroll
            </span>

            {/* Freccia giù */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg
                width="18"
                height="24"
                viewBox="0 0 18 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M9 2 L9 18 M3 13 L9 19 L15 13"
                  stroke="#c9a84c"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Livello UI Scritta BEPPE CIRIANNI (Appare alla fine dell'animazione) */}
        <motion.div
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pointer-events-none"
          style={{ opacity: beppeOpacity, scale: beppeScale }}
        >
          <h2 
            className="font-serif text-5xl md:text-7xl lg:text-[9rem] font-bold tracking-[0.2em] text-black uppercase text-center leading-none"
            style={{ textShadow: "2px 2px 15px rgba(255,255,255,0.4)" }}
          >
            Beppe Cirianni
          </h2>
        </motion.div>

      </div>
    </section>
  );
}
