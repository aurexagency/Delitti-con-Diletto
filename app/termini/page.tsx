export const metadata = {
  title: "Termini e Condizioni — Delitti con Diletto",
  description: "Termini e Condizioni di utilizzo del sito Delitti con Diletto di Beppe Cirianni.",
  robots: { index: false, follow: false },
};

export default function TerminiPage() {
  return (
    <main className="min-h-screen bg-teatro-bordeaux-950 text-teatro-bordeaux-100">
      <div className="w-full max-w-3xl mx-auto px-6 py-32 md:py-40">

        {/* Etichetta */}
        <p className="font-sans text-xs tracking-[0.4em] text-oro-lusso-600 uppercase mb-6">
          Legale
        </p>

        {/* Titolo */}
        <h1 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-oro-lusso-100 uppercase leading-tight mb-8">
          Termini e Condizioni
        </h1>

        {/* Separatore ornamentale */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-oro-lusso-600/60" />
          <span className="font-serif text-xs italic text-teatro-bordeaux-400 tracking-widest">
            Delitti Con Diletto — Beppe Cirianni
          </span>
        </div>

        {/* Placeholder — in attesa dei codici Iubenda */}
        <div className="relative p-10 md:p-14 border border-teatro-bordeaux-800/40 bg-gradient-to-b from-transparent to-teatro-bordeaux-950/40 rounded-sm">

          {/* Angoli decorativi */}
          <span className="absolute top-3 left-3 w-4 h-4 border-t border-l border-oro-lusso-700/30 pointer-events-none" />
          <span className="absolute top-3 right-3 w-4 h-4 border-t border-r border-oro-lusso-700/30 pointer-events-none" />
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-oro-lusso-700/30 pointer-events-none" />
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-oro-lusso-700/30 pointer-events-none" />

          <p className="font-sans text-base text-teatro-bordeaux-200/70 leading-relaxed font-light tracking-wide">
            I Termini e Condizioni saranno pubblicati a breve.
          </p>
        </div>

      </div>
    </main>
  );
}
