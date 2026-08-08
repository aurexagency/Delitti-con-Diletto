import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giuseppe Cirianni | L'Autore",
  description:
    "Scopri la storia di Giuseppe Cirianni, dal servizio nei reparti d'élite dell'Esercito Italiano alla creazione di Delitti Con Diletto e dei Gialli Interattivi.",
};

export default function ChiSonoPage() {
  return (
    <main className="flex flex-col bg-[#080808] text-[#fef8e6] min-h-screen selection:bg-oro-lusso-500/30">
      {/* HERO SECTION */}
      <section className="relative pt-32 pb-20 px-6 lg:px-24 overflow-hidden flex flex-col items-center text-center">
        {/* Decorazione sfondo */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-teatro-bordeaux-950 opacity-20 blur-[150px] pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="block h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-oro-lusso-500" />
            <span className="text-oro-lusso-500 text-xs md:text-sm tracking-[0.3em] uppercase font-sans">
              Dietro le Quinte
            </span>
            <span className="block h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-oro-lusso-500" />
          </div>

          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-wide text-oro-lusso-100">
            Giuseppe Cirianni
          </h1>

          <p className="font-sans text-lg md:text-xl text-white/50 tracking-widest uppercase mt-4">
            Autore, Regista & <br className="md:hidden" /> Colonnello in Congedo
          </p>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <section className="relative pb-32 px-6 lg:px-24 max-w-6xl mx-auto space-y-24 md:space-y-32">
        
        {/* Section 1: Military */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 relative group">
            <div className="absolute -inset-4 bg-teatro-bordeaux-900/20 rounded-lg blur-lg transition-all duration-700 group-hover:bg-teatro-bordeaux-900/40" />
            <div className="relative aspect-[3/4] w-full border border-teatro-bordeaux-800/50 bg-[#111] flex items-center justify-center">
              <span className="text-oro-lusso-500/20 text-6xl font-serif italic">G.C.</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-black/80 to-transparent" />
            </div>
            {/* Decorazione */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b border-l border-oro-lusso-500/30" />
          </div>
          
          <div className="md:col-span-7 space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl text-oro-lusso-200">Una vita in prima linea</h2>
            <div className="h-px w-16 bg-oro-lusso-500/50" />
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/70">
              Giuseppe Cirianni, Colonnello dell&apos;Esercito Italiano, ha prestato servizio per quarant&apos;anni nei reparti d&apos;élite della Cavalleria e dei Paracadutisti dell&apos;Esercito Italiano prima di transitare nella riserva.
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/70">
              Nel corso della sua lunga e decorata carriera, ha pianificato e preso parte a numerose missioni internazionali di peacekeeping e stabilità nei teatri operativi esteri più complessi degli ultimi decenni.
            </p>
          </div>
        </div>

        {/* Section 2: Martial Arts (Reversed layout) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-7 md:order-1 order-2 space-y-6">
            <h2 className="font-serif text-3xl md:text-4xl text-oro-lusso-200">La Disciplina e la Tattica</h2>
            <div className="h-px w-16 bg-oro-lusso-500/50" />
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/70">
              Al solido profilo accademico – che vanta due lauree, in Scienze Strategiche e in Scienze Politiche – affianca una straordinaria competenza sul campo. È un profondo esperto di arti marziali e Maestro di Difesa Personale, avendo raggiunto durante il servizio attivo la massima qualifica per l&apos;Esercito Italiano nella <span className="italic text-oro-lusso-300">&quot;Lotta Ravvicinata Militare e tecniche di disarmo&quot;</span>.
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/70">
              In ambito civile, ha insegnato per oltre vent&apos;anni tecniche di autodifesa a corpi dello Stato e organizzazioni di soccorso (tra cui Carabinieri, Polizia di Stato, Vigili del Fuoco e Croce Rossa Italiana), oltre ad aver progettato e condotto innumerevoli corsi di difesa personale femminile.
            </p>
          </div>
          
          <div className="md:col-span-5 md:order-2 order-1 relative">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-teatro-bordeaux-700 to-transparent absolute top-1/2 -translate-y-1/2" />
            <div className="w-px h-full bg-gradient-to-b from-transparent via-teatro-bordeaux-700 to-transparent absolute left-1/2 -translate-x-1/2" />
            <div className="relative z-10 w-32 h-32 mx-auto border border-oro-lusso-500/30 rounded-full flex items-center justify-center bg-[#080808]">
               <span className="text-oro-lusso-500 text-3xl">⚔</span>
            </div>
          </div>
        </div>

        {/* Section 3: Theatre */}
        <div className="relative p-8 md:p-16 border border-teatro-bordeaux-800/30 bg-[#111] overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-teatro-bordeaux-900/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl text-oro-lusso-100">Il Sipario si Alza</h2>
            <p className="font-sans text-lg md:text-xl leading-relaxed text-white/80">
              Oggi unisce la sua profonda conoscenza delle tattiche operative alla passione per la narrazione scenica: è autore, regista e fondatore della compagnia <strong className="text-oro-lusso-300 font-normal">Delitti con Diletto</strong>.
            </p>
            <p className="font-sans text-base md:text-lg leading-relaxed text-white/60">
              Oltre al grande successo ottenuto con il format delle Cene con Delitto, ha adattato e diretto i suoi soggetti per veri e propri spettacoli teatrali, con all&apos;attivo centinaia di rappresentazioni (oltre 250 repliche).
            </p>
          </div>
        </div>

        {/* Section 4: Books */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <div className="space-y-6">
             <h2 className="font-serif text-3xl md:text-4xl text-oro-lusso-200">L&apos;Intrattenimento Immersivo</h2>
             <div className="h-px w-16 bg-oro-lusso-500/50" />
             <p className="font-sans text-base md:text-lg leading-relaxed text-white/70">
                Autore prolifico, conta al suo attivo più di venti copioni originali, destinati a essere trasformati in altrettanti romanzi che andranno a comporre l&apos;avvincente collana <em className="text-oro-lusso-300">I Casi del Commissario Manganello</em>.
             </p>
          </div>
          <div className="bg-gradient-to-br from-[#1a0a0f] to-[#0d0508] p-8 border-l-2 border-oro-lusso-500/40 relative">
             <span className="text-6xl text-oro-lusso-500/10 absolute top-4 left-4 font-serif">&quot;</span>
             <p className="font-serif text-xl md:text-2xl leading-relaxed text-white/80 relative z-10 italic mt-6">
               Il Delitto del Dragone, che è il primo della serie, nasce proprio da questa scintilla: la fusione perfetta tra l&apos;esperienza di una vita in prima linea e l&apos;amore per il giallo deduttivo, teatrale e interattivo.
             </p>
          </div>
        </div>

      </section>
    </main>
  );
}
