# Delitti Con Diletto
### *La scena del crimine è aperta. Il pubblico aspetta.*

> Piattaforma web ufficiale di **Beppe Cirianni** — autore di murder mystery interattivi, romanzi e spettacoli teatrali. Un'esperienza digitale pensata per estendere il gioco oltre la pagina stampata.

---

## Il Progetto

**Delitti Con Diletto** non è un semplice sito vetrina. È un'esperienza narrativa a sé stante.

Il lettore che ha terminato il libro può accedere a una sezione investigativa segreta: inserire la parola-chiave nascosta nel testo, sbloccare un **lucchetto digitale animato**, accusare il colpevole e scoprire se ha risolto il caso prima che il sipario cada.

Il sistema di gioco è completamente gestito lato server, senza mai esporre le soluzioni nel codice client.

---

## ⚗️ Tech Stack

| Strato | Tecnologia | Versione |
|--------|-----------|---------|
| Framework | [Next.js](https://nextjs.org/) (App Router) | `^16.2.9` |
| Linguaggio | TypeScript | `^5` |
| UI Library | React | `^19` |
| Styling | Tailwind CSS | `^4` |
| Animazioni scroll | [Framer Motion](https://www.framer.com/motion/) | `^12` |
| Animazioni SVG | [Anime.js](https://animejs.com/) | `^4` (API modulare) |
| Email transazionali | [Resend](https://resend.com/) | `^6` |
| Deploy | [Vercel](https://vercel.com/) | — |

---

## ✦ Features Principali

### 🎭 Hero Section con Animazione Scroll-Driven
Una sequenza di **89 frame WebP** viene riprodotta sincronizzata con lo scroll della pagina tramite Canvas API. Il risultato è un'animazione cinematografica che introduce il mondo teatrale di Beppe Cirianni senza dipendere da librerie esterne per il rendering.

### 🔒 Il Lucchetto Digitale (Sistema di Sblocco Animato)
Il cuore dell'esperienza interattiva. Implementato in `components/InvestigazioneForm.tsx`:

- Un **lucchetto SVG custom** con 7 perni meccanici, disegnato con gradienti oro e effetti glow.
- Man mano che il lettore digita la parola-chiave segreta (nascosta nel libro), **ogni perno si solleva** con un'animazione Anime.js dedicata.
- Una lettera errata innesca uno **shake rosso** sull'input tramite Framer Motion.
- Quando tutte e 7 le lettere sono corrette, il grillo si apre e il form di indagine appare con una transizione fluida.

### 🕵️ Validazione Server-Side delle Indagini
La Route Handler `/api/verifica-delitto` gestisce la logica investigativa completa lato server:

- **Valutazione multi-livello**: distingue tra "vittoria perfetta" (tutte le keyword trovate), vittoria semplice e sconfitta parziale.
- **Invio email automatico** via Resend: il lettore riceve un messaggio personalizzato con l'esito dell'indagine.
- **Le soluzioni non vengono mai esposte** al client: tutti i confronti avvengono esclusivamente nelle variabili d'ambiente server.

### 📖 Sezione Libri & Spettacoli
Presentazione delle pubblicazioni e del portfolio teatrale con card animate, slider orizzontale e archivio degli spettacoli realizzati.

### 📰 Rassegna Stampa Animata
Sezione "Dicono di Noi" con scorrimento marquee automatico delle recensioni e degli articoli giornalistici.

### 🗺️ Routing Completo (App Router)
```
/                          → Home Page
/chi-siamo                 → Biografia dell'autore
/libri-attivi              → Catalogo pubblicazioni
/libri-attivi/[slug]       → Pagina libro singolo con sistema investigativo
/spettacoli                → Portfolio teatrale
/contatti                  → Form di contatto
/api/verifica-delitto      → Route Handler (server-only)
```

---

## 🚀 Installazione Locale

### 1. Clona il repository

```bash
git clone https://github.com/aurexagency/Delitti-con-Diletto.git
cd Delitti-con-Diletto
```

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Configura le variabili d'ambiente

> [!IMPORTANT]
> Senza il file `.env.local` il modulo investigativo non funzionerà. Il server risponderà con un errore di configurazione e nessuna email verrà inviata.

Crea un file `.env.local` nella root del progetto con la seguente struttura:

```env
# ── Resend (Email transazionali) ──────────────────────────────
RESEND_API_KEY="re_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
EMAIL_FROM="Nome Mittente <noreply@tuodominio.com>"

# ── Soluzioni Segrete (MAI esporre nel codice client) ─────────
# Formato: "sospettato-id,complice-id"
SOLUZIONE_DELITTO_DRAGONE="colpevole-id,complice-id"

# URL del capitolo finale sbloccato dopo la vittoria
URL_ULTIMO_CAPITOLO_DRAGONE="https://www.tuosito.it/capitolo-finale/secret-url"

# Codice sconto inviato via email in caso di vittoria
CODICE_SCONTO_VITTORIA="PAROLA CODICE"

# Keyword per la "vittoria perfetta" (separate da virgola, in minuscolo)
KEYWORDS_DRAGONE="keyword1,keyword2,keyword3,keyword4,keyword5"
```

> [!TIP]
> Ottieni la tua chiave API gratuita su [resend.com](https://resend.com). Il piano free permette 3.000 email/mese, più che sufficienti per un lancio.

### 4. Avvia il server di sviluppo

```bash
npm run dev
```

Il sito sarà disponibile su [http://localhost:3000](http://localhost:3000).

---

## 🏗️ Build di Produzione

```bash
npm run build
npm run start
```

---

## 📁 Struttura del Progetto

```
/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer globali)
│   ├── page.tsx                # Home Page
│   ├── chi-siamo/
│   ├── libri-attivi/
│   │   └── [slug]/             # Pagina libro dinamica
│   ├── spettacoli/
│   ├── contatti/
│   └── api/
│       └── verifica-delitto/   # Route Handler server-side
│           └── route.ts
├── components/
│   ├── Hero.tsx                # Animazione scroll-driven (Canvas)
│   ├── Navbar.tsx              # Header sticky con glassmorphism
│   ├── InvestigazioneForm.tsx  # Lucchetto SVG + form investigativo
│   ├── ActiveBooks.tsx         # Griglia libri
│   ├── TheatricalShows.tsx     # Portfolio spettacoli
│   ├── PressReviews.tsx        # Rassegna stampa marquee
│   ├── Footer.tsx
│   └── ...
├── public/
│   └── hero-frame 3/           # 89 frame WebP per l'animazione Hero
└── tailwind.config.ts
```

---

## 🌐 Deploy su Vercel

Il progetto è deployato con deploy continuo dal branch `main`.

Per fare il deploy del tuo fork:
1. Importa il repository su [vercel.com](https://vercel.com)
2. Aggiungi tutte le variabili d'ambiente elencate sopra tramite **Settings → Environment Variables**
3. Vercel si occuperà del build e del deploy automaticamente ad ogni push

---

## 📜 Licenza

Tutti i contenuti testuali, le storie, i personaggi e le soluzioni dei misteri sono di proprietà esclusiva di **Beppe Cirianni**. Il codice sorgente è privato e riservato.

---

<div align="center">

*"Il delitto perfetto non esiste. Esiste solo un'indagine ancora aperta."*

**— Beppe Cirianni**

</div>
