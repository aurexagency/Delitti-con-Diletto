import Image from "next/image";
import InvestigazioneForm from "@/components/InvestigazioneForm";

export const metadata = {
  title: "Il Delitto del Dragone — Delitti con Diletto",
  description:
    "Scopri il romanzo 'Il Delitto del Dragone'. Un gioco d'investigazione tra misteri e veleni. Sei pronto ad accusare il colpevole?",
};

export default function IlDelittoDelDragonePage() {
  return (
    <main className="min-h-screen bg-teatro-bordeaux-950 text-teatro-bordeaux-100">

      {/* ── HERO SECTION ─────────────────────────────────────────── */}
      <section className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center gap-0 overflow-hidden">

        {/* Sfondo atmosferico */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(246,187,9,0.04),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(57,10,21,0.8),transparent_70%)] pointer-events-none" />

        {/* Linee decorative verticali */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-oro-lusso-800/20 to-transparent hidden lg:block" />
        <div className="absolute right-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-oro-lusso-800/20 to-transparent hidden lg:block" />

        {/* Colonna copertina */}
        <div className="relative z-10 flex-1 flex items-center justify-center md:justify-end py-24 px-8 md:px-16 lg:pr-20">
          <div className="relative group">
            {/* Alone dorato al hover */}
            <div className="absolute -inset-4 bg-oro-lusso-500/5 rounded-sm blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            {/* Cornice */}
            <div className="relative shadow-[0_30px_80px_rgba(0,0,0,0.8),0_0_40px_rgba(246,187,9,0.06)] transition-transform duration-700 ease-out group-hover:scale-[1.02] group-hover:shadow-[0_40px_100px_rgba(0,0,0,0.9),0_0_60px_rgba(246,187,9,0.1)]">
              {/* Angoli decorativi dorati */}
              <span className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-oro-lusso-600/60 z-20" />
              <span className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-oro-lusso-600/60 z-20" />
              <span className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-oro-lusso-600/60 z-20" />
              <span className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-oro-lusso-600/60 z-20" />

              <Image
                src="/copertine%20libri/il%20delitto%20del%20dragone.jpg"
                alt="Copertina del libro Il Delitto del Dragone"
                width={380}
                height={540}
                className="relative z-10 block"
                priority
              />
            </div>
          </div>
        </div>

        {/* Colonna testo */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-24 px-8 md:px-16 lg:pl-20 md:border-l border-teatro-bordeaux-800/30">

          {/* Etichetta categoria */}
          <p className="font-sans text-xs tracking-[0.35em] text-oro-lusso-600 uppercase mb-6">
            Romanzo — 2026
          </p>

          {/* Titolo */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-oro-lusso-100 leading-tight tracking-wide uppercase mb-8">
            Il Delitto<br />
            <span className="text-oro-lusso-400">del Dragone</span>
          </h1>

          {/* Separatore */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-px bg-oro-lusso-600/60" />
            <span className="font-serif text-xs italic text-teatro-bordeaux-400 tracking-widest">
              Un&apos;indagine in tre atti
            </span>
          </div>

          {/* Tagline */}
          <p className="font-sans text-base text-teatro-bordeaux-200/80 leading-relaxed max-w-md font-light mb-12">
            Una cena di gala finita in tragedia. Il colpevole si nasconde tra gli invitati.<br />
            Scopri l'assassino!
          </p>

          {/* CTA / freccia scroll */}
          <div className="flex items-center gap-3 text-teatro-bordeaux-500">
            <div className="w-6 h-px bg-teatro-bordeaux-700" />
            <span className="font-sans text-xs tracking-[0.25em] uppercase">
              Scorri per indagare
            </span>
          </div>
        </div>

        {/* Freccia scroll animata */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
          <div className="w-px h-8 bg-oro-lusso-600" />
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" className="text-oro-lusso-600">
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </section>

      {/* ── SEZIONE DESCRIZIONE ───────────────────────────────────── */}
      <section className="w-full max-w-3xl mx-auto px-6 py-24">

        {/* Header sezione */}
        <div className="flex items-center gap-6 mb-14">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-teatro-bordeaux-700/50 to-transparent" />
          <span className="font-serif text-xs tracking-[0.35em] text-teatro-bordeaux-400 uppercase">
            Sinossi
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-teatro-bordeaux-700/50 to-transparent" />
        </div>

        {/* Card descrizione */}
        <div className="relative p-12 md:p-16 lg:p-20 border border-teatro-bordeaux-800/40 bg-gradient-to-b from-transparent to-teatro-bordeaux-950/40 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]">

          {/* Angoli decorativi */}
          <span className="absolute top-4 left-4 w-5 h-5 border-t border-l border-oro-lusso-700/40 pointer-events-none" />
          <span className="absolute top-4 right-4 w-5 h-5 border-t border-r border-oro-lusso-700/40 pointer-events-none" />
          <span className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-oro-lusso-700/40 pointer-events-none" />
          <span className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-oro-lusso-700/40 pointer-events-none" />

          {/* Virgolette decorative alte */}
          <div className="font-serif text-7xl text-oro-lusso-800/20 leading-none mb-8 select-none">&ldquo;</div>

          <div className="space-y-8 font-sans text-base md:text-lg text-teatro-bordeaux-200/85 leading-[2] font-light">
            <p>
              La sfarzosa inaugurazione di un ristorante di lusso si tinge di sangue quando Gustavo Benelli,
              imprenditore consumato dai vizi e da oscuri debiti, viene trafitto a morte da un misterioso
              killer armato di spada tradizionale cinese.
            </p>
            
            <p>
              L&apos;assassino svanisce nel buio, lasciando dietro di sé solo l&apos;emblema di un dragone e un
              enigmatico motto in latino:{' '}
              <span className="font-serif italic text-oro-lusso-400 text-xl md:text-2xl tracking-wide px-1">
                &quot;Ubi Heroes Audent&quot;
              </span>.
            </p>
            
            <p>
              A districare questa complessa tela di inganni e false piste orientali saranno il brillante
              Commissario Manganello e il suo empatico braccio destro, l&apos;agente Diomajuta.
              Ma non saranno soli.
            </p>

            {/* Separatore elegante per l'ultima parte */}
            <div className="flex items-center gap-4 py-4">
               <div className="flex-1 h-px bg-gradient-to-r from-transparent via-oro-lusso-700/30 to-transparent" />
            </div>

            <p className="text-oro-lusso-200/95 font-medium tracking-wide">
              Questo non è un semplice romanzo, è un&apos;indagine interattiva: la narrazione si
              interromperà al culmine della tensione. Spetterà a te, lettore, analizzare gli indizi,
              rompere la quarta parete e accusare il colpevole per sbloccare l&apos;ultimo, decisivo capitolo.
            </p>
          </div>

          {/* Virgolette decorative basse */}
          <div className="font-serif text-7xl text-oro-lusso-800/20 leading-none mt-8 text-right select-none">&rdquo;</div>
        </div>

      </section>

      {/* ── MODULO INVESTIGAZIONE ────────────────────────────────── */}
      <InvestigazioneForm />

      {/* Spazio footer */}
      <div className="h-24" />

    </main>
  );
}
