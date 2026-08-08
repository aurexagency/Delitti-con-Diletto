import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Spettacoli",
  description:
    "Il portfolio teatrale di Delitti Con Diletto: murder mystery dinner, spettacoli interattivi e serate da brivido.",
};

import PressReviews from "@/components/PressReviews";
import ShowsSlider from "@/components/ShowsSlider";

export default function SpettacoliPage() {
  return (
    <main className="flex flex-col bg-[#080808]">
      <section className="min-h-screen flex flex-col relative overflow-hidden pt-32 pb-24 px-6">
        {/* Decorazione sfondo — alone teatrale */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="w-[600px] h-[600px] rounded-full bg-teatro-bordeaux-950 opacity-30 blur-[120px]" />
        </div>

        {/* Contenuto Header */}
        <div className="relative z-10 flex flex-col items-center text-center gap-6 mb-16">
          <div className="flex items-center gap-4 mb-2">
            <span className="block h-px w-16 bg-oro-lusso-500 opacity-60" />
            <span className="text-oro-lusso-500 text-xs tracking-[0.35em] uppercase font-sans opacity-80">
              Esperienze Investigative
            </span>
            <span className="block h-px w-16 bg-oro-lusso-500 opacity-60" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl font-semibold tracking-widest text-[#fef8e6]">
            Spettacoli
          </h1>

          <div className="flex items-center gap-3 my-2">
            <span className="block h-px w-24 bg-[#fef8e6] opacity-20" />
            <span className="text-oro-lusso-400 text-lg">✦</span>
            <span className="block h-px w-24 bg-[#fef8e6] opacity-20" />
          </div>

          <p className="font-sans text-base md:text-lg text-[#fef8e6]/60 max-w-md tracking-wide leading-relaxed">
            Esplora il nostro portfolio completo di eventi interattivi e cene con delitto.
          </p>
        </div>

        {/* Slider Spettacoli */}
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <ShowsSlider />
        </div>
      </section>

      <PressReviews />
    </main>
  );
}
