/**
 * Root Layout — Delitti Con Diletto
 *
 * Server Component (default in Next.js App Router).
 * Responsabile di:
 * - Importare i font da Google (Cormorant Garamond + Inter)
 * - Definire i metadati SEO base
 * - Iniettare la Navbar globale
 * - Wrappare tutti i children nel body
 */

import type { Metadata } from "next";
import { Cinzel, Poppins } from "next/font/google";
import "./globals.css";
import ThematicNavbar from "@/components/ThematicNavbar";
import Footer from "@/components/Footer";
import IubendaBanner from "@/components/IubendaBanner";

/* ── Font: Cinzel (Serif — titoli eleganti e teatrali) ────── */
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cinzel",
  display: "swap",
});

/* ── Font: Poppins (Sans-serif — lettura e UI pulita) ────── */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

/* ── Metadati SEO ─────────────────────────────────────────── */
export const metadata: Metadata = {
  title: {
    default: "Delitti Con Diletto | Beppe Cirianni",
    template: "%s | Delitti Con Diletto",
  },
  description:
    "Sito ufficiale dell'autore Beppe Cirianni. Libri, spettacoli teatrali e murder mystery dinner: scopri un universo dove il delitto diventa diletto.",
  keywords: [
    "Delitti Con Diletto",
    "Beppe Cirianni",
    "murder mystery",
    "spettacoli teatrali",
    "libri gialli",
    "cena con delitto",
  ],
  authors: [{ name: "Beppe Cirianni" }],
  creator: "Beppe Cirianni",
  metadataBase: new URL("https://www.delitticondiletto.it"),
  openGraph: {
    type: "website",
    locale: "it_IT",
    siteName: "Delitti Con Diletto",
    title: "Delitti Con Diletto | Beppe Cirianni",
    description:
      "Sito ufficiale dell'autore Beppe Cirianni. Libri, spettacoli teatrali e murder mystery dinner.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* ── Root Layout ──────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="it"
      className={`${cinzel.variable} ${poppins.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="bg-[#390a15] text-[#fef8e6] antialiased">
        {/* Navbar tematica a forma di pugnale */}
        <ThematicNavbar />

        {/* Contenuto della pagina corrente */}
        {children}

        {/* Footer globale — persiste su tutte le pagine */}
        <Footer />

        {/* Banner cookie Iubenda — iniettato dopo l'interazione (afterInteractive) */}
        <IubendaBanner />
      </body>
    </html>
  );
}
