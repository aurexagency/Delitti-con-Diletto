/**
 * Home Page — Delitti Con Diletto
 *
 * Server Component (default Next.js App Router).
 */

import Hero from "@/components/Hero";
import ActiveBooks from "@/components/ActiveBooks";
import AboutPreview from "@/components/AboutPreview";
import TheatricalShows from "@/components/TheatricalShows";

export default function HomePage() {
  return (
    <main className="flex flex-col bg-teatro-bordeaux-950">
      {/* Hero Section con animazioni (Client Component) */}
      <Hero />

      {/* Sezione Libri Attivi */}
      <ActiveBooks />

      {/* Sezione Chi Sono — Anteprima autore */}
      <AboutPreview />

      {/* Sezione Spettacoli — Portfolio teatrale */}
      <TheatricalShows />
    </main>
  );
}
