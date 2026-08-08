import type { Metadata } from "next";
import ActiveBooks from "@/components/ActiveBooks";

export const metadata: Metadata = {
  title: "Libri Attivi",
  description:
    "Esplora le pubblicazioni di Beppe Cirianni: romanzi, gialli e murder mystery da leggere e vivere.",
};

export default function LibriAttiviPage() {
  return (
    <main className="min-h-screen bg-teatro-bordeaux-950 flex flex-col pt-20">
      <ActiveBooks />
    </main>
  );
}
