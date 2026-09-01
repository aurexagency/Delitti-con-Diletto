import Script from "next/script";

export const metadata = {
  title: "Cookie Policy — Delitti con Diletto",
  description: "Informativa sull'uso dei cookie del sito Delitti con Diletto di Beppe Cirianni.",
  robots: { index: false, follow: false },
};

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-teatro-bordeaux-950 text-teatro-bordeaux-100">
      <div className="w-full max-w-3xl mx-auto px-6 py-32 md:py-40">

        {/* Etichetta */}
        <p className="font-sans text-xs tracking-[0.4em] text-oro-lusso-600 uppercase mb-6">
          Legale
        </p>

        {/* Titolo */}
        <h1 className="font-serif text-4xl md:text-5xl font-light tracking-widest text-oro-lusso-100 uppercase leading-tight mb-8">
          Cookie Policy
        </h1>

        {/* Separatore ornamentale */}
        <div className="flex items-center gap-4 mb-16">
          <div className="w-12 h-px bg-oro-lusso-600/60" />
          <span className="font-serif text-xs italic text-teatro-bordeaux-400 tracking-widest">
            Delitti Con Diletto — Beppe Cirianni
          </span>
        </div>

        {/* Contenuto Iubenda — il JS di Iubenda trasforma questo anchor in un iframe */}
        <div className="prose prose-invert max-w-none">
          {/*
            NOTA: Le classi iubenda-* NON sono classi Tailwind.
            Sono classi speciali riconosciute dallo script iubenda.js
            che usa questo anchor come punto di iniezione per l'iframe
            con il testo completo della cookie policy.
          */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="https://www.iubenda.com/privacy-policy/35667040/cookie-policy"
            className="iubenda-black iubenda-noiframe iubenda-embed"
            title="Cookie Policy"
          >
            Cookie Policy
          </a>
        </div>

      </div>

      {/* Script Iubenda — trasforma il link sopra nell'iframe della policy */}
      <Script
        id="iubenda-cookie"
        src="https://cdn.iubenda.com/iubenda.js"
        strategy="afterInteractive"
      />
    </main>
  );
}
