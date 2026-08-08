---
trigger: always_on
---

# STACK TECNOLOGICO
- **Framework Core:** Next.js (utilizza l'App Router `/app`).
- **Libreria UI:** React (usa Functional Components e Hooks).
- **Styling:** Tailwind CSS. Usa utility classes. Evita CSS personalizzato (file .css) a meno che non sia strettamente necessario per animazioni complesse o reset globali.
- **Linguaggio:** JavaScript / TypeScript (preferisci TypeScript per la tipizzazione rigorosa dei dati di libri e spettacoli).
- **Backend/API:** Node.js (sfrutta le Route Handlers di Next.js in `/app/api`).
- **Animazioni:** Per gli effetti "wow" e le animazioni allo scroll (es. effetto parallasse), utilizza librerie moderne e performanti (es. Framer Motion o GSAP).

## Regole Architetturali
- Usa i Server Components di default in Next.js per massimizzare le performance SEO.
- Aggiungi la direttiva `"use client"` solo nei componenti che richiedono interattività lato client, gestione dello stato (useState, useEffect) o animazioni (es. la Hero Section).
- Scrivi codice modulare: separa i componenti UI riutilizzabili (es. bottoni, card libri) in una cartella `/components`.