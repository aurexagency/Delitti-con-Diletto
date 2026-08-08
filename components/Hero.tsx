"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FRAME_COUNT = 89;

// Funzione helper per ottenere il percorso dell'immagine
const getImagePath = (index: number) => {
  const paddedIndex = index.toString().padStart(3, "0");
  return encodeURI(`/hero-frame 3/hero-frame 3_${paddedIndex}.webp`);
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);

  // Gestione dell'opacità e traslazione del testo tramite Framer Motion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Il testo iniziale svanisce gradualmente durante la prima metà dello scroll
  const textOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 0.25], ["0%", "-20%"]);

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
      });
    };

    handleResize();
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

        {/* Livello UI iniziale */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 pointer-events-none"
          style={{ opacity: textOpacity, y: textY }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            className="font-serif text-6xl md:text-8xl lg:text-9xl font-light italic text-[#F5F0E8] leading-tight drop-shadow-xl text-center"
          >
            
          </motion.h1>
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
