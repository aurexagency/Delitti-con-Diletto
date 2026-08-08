import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contatti",
  description:
    "Contatta Beppe Cirianni per informazioni su spettacoli, libri, collaborazioni e serate murder mystery.",
};

export default function ContattiPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#080808] relative overflow-hidden px-6">
      {/* Decorazione sfondo — alone teatrale */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="w-[600px] h-[600px] rounded-full bg-teatro-bordeaux-950 opacity-30 blur-[120px]" />
      </div>

      {/* Contenuto */}
      <div className="relative z-10 flex flex-col items-center text-center gap-6">
        <div className="flex items-center gap-4 mb-2">
          <span className="block h-px w-16 bg-oro-lusso-500 opacity-60" />
          <span className="text-oro-lusso-500 text-xs tracking-[0.35em] uppercase font-sans opacity-80">
            In Allestimento
          </span>
          <span className="block h-px w-16 bg-oro-lusso-500 opacity-60" />
        </div>

        <h1 className="font-serif text-5xl md:text-7xl font-semibold tracking-widest text-[#fef8e6]">
          Contatti
        </h1>

        <div className="flex items-center gap-3 my-2">
          <span className="block h-px w-24 bg-[#fef8e6] opacity-20" />
          <span className="text-oro-lusso-400 text-lg">✦</span>
          <span className="block h-px w-24 bg-[#fef8e6] opacity-20" />
        </div>

        <p className="font-sans text-base md:text-lg text-[#fef8e6]/60 max-w-md tracking-wide leading-relaxed">
          Le indagini sono ancora in corso.
          <br />
          <span className="italic">Pagina in allestimento.</span>
        </p>
      </div>
    </main>
  );
}
