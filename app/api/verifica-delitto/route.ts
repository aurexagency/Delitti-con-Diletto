import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

/* ═══════════════════════════════════════════════════════════
   TIPI
═══════════════════════════════════════════════════════════ */

interface RequestBody {
  sospettatiSelezionati: string[];
  dinamica: string;
  emailDestinatario: string;
  nomeDestinatario?: string;
}

/** I 3 possibili esiti della valutazione */
type EsitoValutazione = "Sbagliata" | "Semi-Corretta" | "Vittoria Perfetta";

/* ═══════════════════════════════════════════════════════════
   HELPER — PARSING ENV
═══════════════════════════════════════════════════════════ */

/**
 * Legge una variabile d'ambiente e la trasforma in array di stringhe
 * normalizzate (minuscolo, trim). Lancia errore se mancante.
 */
function envToArray(key: string): string[] {
  const raw = process.env[key];
  if (!raw) throw new Error(`ENV mancante: ${key}`);
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

/**
 * Legge una variabile d'ambiente come stringa. Lancia errore se mancante.
 */
function envString(key: string): string {
  const raw = process.env[key];
  if (!raw) throw new Error(`ENV mancante: ${key}`);
  return raw.trim();
}

/* ═══════════════════════════════════════════════════════════
   HELPER — VALIDAZIONE LOGICA
═══════════════════════════════════════════════════════════ */

/**
 * FASE 1 — Confronta i sospettati selezionati dall'utente con la soluzione.
 * Il confronto è order-independent: normalizza entrambi gli array prima di confrontarli.
 */
function validaSospettati(
  selezionati: string[],
  soluzione: string[]
): boolean {
  const normalizza = (arr: string[]) =>
    [...arr].map((s) => s.trim().toLowerCase()).sort();

  const a = normalizza(selezionati);
  const b = normalizza(soluzione);

  return a.length === b.length && a.every((val, i) => val === b[i]);
}

/**
 * FASE 2 — Conta quante keyword sono presenti nel testo della dinamica.
 * Usa `includes` sulla stringa normalizzata in minuscolo.
 * Ritorna il numero di keyword trovate.
 */
function contaKeywords(dinamica: string, keywords: string[]): number {
  const testoNorm = dinamica.toLowerCase();
  return keywords.filter((kw) => testoNorm.includes(kw)).length;
}

/* ═══════════════════════════════════════════════════════════
   TEMPLATE EMAIL — Lettore (singola email fissa)
═══════════════════════════════════════════════════════════ */

/**
 * Costruisce l'email HTML "Quiet Luxury" per il lettore.
 * Sfondo scuro #080808, accenti bordeaux e oro, font Serif.
 * Testo fisso indipendente dall'esito + bottone CTA.
 */
function buildEmailLettore(urlAllegato: string): {
  subject: string;
  html: string;
} {
  const subject = "🔍 La verità ti attende — Delitti Con Diletto";

  const html = /* html */ `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Delitti Con Diletto</title>
</head>
<body style="margin:0;padding:0;background-color:#080808;font-family:Georgia,'Times New Roman',serif;">

  <!-- Wrapper centrato -->
  <table role="presentation" cellpadding="0" cellspacing="0"
    style="width:100%;max-width:620px;margin:40px auto;background-color:#110607;border:1px solid #2a0a10;border-radius:2px;">

    <!-- Header -->
    <tr>
      <td style="padding:36px 48px 24px;text-align:center;border-bottom:1px solid #2a0a10;">
        <p style="margin:0;font-family:Georgia,serif;font-size:10px;letter-spacing:0.4em;
                  text-transform:uppercase;color:#c59507;opacity:0.7;">
          Delitti Con Diletto
        </p>
        <h1 style="margin:12px 0 0;font-family:Georgia,serif;font-size:22px;font-weight:400;
                   letter-spacing:0.2em;text-transform:uppercase;color:#fef8e6;">
          Il Delitto del Dragone
        </h1>
        <!-- Separatore ornamentale -->
        <div style="margin:20px auto 0;width:80px;height:1px;background:linear-gradient(to right,transparent,#c59507,transparent);"></div>
      </td>
    </tr>

    <!-- Corpo -->
    <tr>
      <td style="padding:40px 48px;">

        <!-- Icona decorativa -->
        <p style="text-align:center;margin:0 0 28px;font-size:32px;letter-spacing:0.1em;">🎭</p>

        <!-- Titolo sezione -->
        <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:18px;font-weight:400;
                   letter-spacing:0.25em;text-transform:uppercase;color:#c59507;text-align:center;">
          La Verità Ti Attende
        </h2>
        <div style="margin:0 auto 32px;width:60px;height:1px;background-color:#c59507;opacity:0.4;"></div>

        <!-- Testo fisso -->
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.85;">
          Caro lettore,
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.75;">
          Innanzitutto, grazie per il tuo impegno e per esserti messo in gioco accettando questa sfida. Analizzare i dialoghi, studiare la scena del crimine e non lasciarsi ingannare dalle apparenze richiede un notevole fiuto investigativo, e tu hai dimostrato di avere la stoffa del vero detective.
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.75;">
          In questa email non ti anticiperò nulla. Non ti dirò se il tuo intuito ha fatto centro o se, al contrario, la mente criminale che si cela dietro questo omicidio è riuscita a beffarti con i suoi abili depistaggi.
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.75;">
          Per scoprire come sono andate veramente le cose, ti invito a scaricare l'ultimo capitolo ufficiale con la vera soluzione del caso svelata dal Commissario Manganello. Leggilo d'un fiato e confronta la realtà dei fatti con la tua ipotesi investigativa.
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.75;">
          E c'è di più: se il tuo intuito non ha fallito e hai individuato non solo il colpevole esatto, ma anche la corretta dinamica del delitto, sarai premiato per la tua abilità. Riceverai presto un coupon speciale con uno sconto del 30% sull'acquisto del prossimo libro della collana.
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.75;">
          Il sipario sta per calare definitivamente. Clicca sul pulsante qui sotto e scopri la verità!
        </p>
        <p style="margin:0 0 36px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.85;">
          A presto per una nuova indagine.
        </p>

        <!-- CTA Button -->
        <div style="text-align:center;margin:0 0 8px;">
          <a href="${urlAllegato}"
            style="display:inline-block;padding:16px 40px;font-family:Georgia,serif;
                   font-size:13px;letter-spacing:0.2em;text-transform:uppercase;
                   color:#1a0507;background-color:#f6bb09;text-decoration:none;
                   border-radius:2px;font-weight:700;">
            Scarica l'ultimo capitolo
          </a>
        </div>
        <p style="text-align:center;margin:16px 0 0;font-size:10px;letter-spacing:0.2em;
                  text-transform:uppercase;color:#fef8e6;opacity:0.3;">
          — il sipario cala, la verità si svela —
        </p>

      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:24px 48px 36px;text-align:center;border-top:1px solid #2a0a10;">
        <div style="margin:0 auto 16px;width:80px;height:1px;background:linear-gradient(to right,transparent,#c59507,transparent);"></div>
        <p style="margin:0;font-family:Georgia,serif;font-size:10px;letter-spacing:0.25em;
                  text-transform:uppercase;color:#fef8e6;opacity:0.25;">
          © Beppe Cirianni — Delitti Con Diletto
        </p>
      </td>
    </tr>

  </table>
</body>
</html>`;

  return { subject, html };
}

/* ═══════════════════════════════════════════════════════════
   TEMPLATE EMAIL — Report Segreto per Amministratore
═══════════════════════════════════════════════════════════ */

/**
 * Costruisce l'email di report interno da inviare all'amministratore.
 * Contiene l'esito della valutazione, i sospettati indicati e la dinamica.
 */
function buildEmailReport(
  emailLettore: string,
  esito: EsitoValutazione,
  sospettati: string[],
  dinamica: string
): { subject: string; html: string } {
  const subject = `📋 Report Indagine — ${esito}`;

  const html = /* html */ `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Report Indagine</title>
</head>
<body style="margin:0;padding:0;background-color:#080808;font-family:Georgia,'Times New Roman',serif;">
  <table role="presentation" cellpadding="0" cellspacing="0"
    style="width:100%;max-width:620px;margin:40px auto;background-color:#110607;border:1px solid #2a0a10;border-radius:2px;">
    <tr>
      <td style="padding:36px 48px;">
        <h1 style="margin:0 0 24px;font-family:Georgia,serif;font-size:20px;font-weight:400;
                   letter-spacing:0.15em;color:#c59507;">
          Nuova Indagine Ricevuta!
        </h1>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.8;color:#fef8e6;opacity:0.85;">
          <strong style="color:#c59507;">Lettore:</strong> ${emailLettore}
        </p>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.8;color:#fef8e6;opacity:0.85;">
          <strong style="color:#c59507;">Esito Valutazione Sistema:</strong> ${esito}
        </p>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.8;color:#fef8e6;opacity:0.85;">
          <strong style="color:#c59507;">Sospettati indicati:</strong> ${JSON.stringify(sospettati)}
        </p>
        <p style="margin:0;font-size:15px;line-height:1.8;color:#fef8e6;opacity:0.85;">
          <strong style="color:#c59507;">Dinamica inserita:</strong> ${dinamica || "<em>Nessuna dinamica fornita</em>"}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  return { subject, html };
}

/* ═══════════════════════════════════════════════════════════
   ROUTE HANDLER — POST /api/verifica-delitto
═══════════════════════════════════════════════════════════ */

export async function POST(req: NextRequest): Promise<NextResponse> {
  /* ── 0. Inizializzazione Resend ── */
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json(
      { errore: "Configurazione email mancante." },
      { status: 500 }
    );
  }
  const resend = new Resend(resendKey);

  /* ── 1. Parsing del body ── */
  let body: RequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { errore: "Body della richiesta non valido." },
      { status: 400 }
    );
  }

  const {
    sospettatiSelezionati,
    dinamica,
    emailDestinatario,
  } = body;

  /* ── 2. Validazione campi obbligatori ── */
  if (!emailDestinatario || !Array.isArray(sospettatiSelezionati)) {
    return NextResponse.json(
      { errore: "Campi obbligatori mancanti: emailDestinatario, sospettatiSelezionati." },
      { status: 400 }
    );
  }

  /* ── 3. Lettura variabili d'ambiente ── */
  let soluzione: string[];
  let keywords: string[];
  let urlAllegato: string;
  let emailFrom: string;

  try {
    soluzione = envToArray("SOLUZIONE_DELITTO_DRAGONE");
    keywords = envToArray("KEYWORDS_DRAGONE");
    urlAllegato = process.env.URL_ALLEGATO_DRAGONE || envString("URL_ULTIMO_CAPITOLO_DRAGONE");
    emailFrom = envString("EMAIL_FROM");
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Errore ENV";
    console.error("[verifica-delitto] ENV error:", msg);
    return NextResponse.json({ errore: msg }, { status: 500 });
  }

  /* ── 4. FASE 1 — Validazione sospettati ── */
  const colpevoliEsatti = validaSospettati(sospettatiSelezionati, soluzione);

  /* ── 5. FASE 2 — Keyword matching sulla dinamica (solo se colpevoli esatti) ── */
  const SOGLIA_PERFETTA = 3; // numero minimo di keyword per la vittoria
  let esito: EsitoValutazione;
  let keywordsContate = 0;

  if (!colpevoliEsatti) {
    // Sospettati sbagliati
    esito = "Sbagliata";
  } else {
    keywordsContate = contaKeywords(dinamica ?? "", keywords);
    esito = keywordsContate >= SOGLIA_PERFETTA ? "Vittoria Perfetta" : "Semi-Corretta";
  }

  /* ── 6. Invio email al LETTORE (testo fisso + bottone) ── */
  const emailLettore = buildEmailLettore(urlAllegato);

  try {
    const { error: resendError } = await resend.emails.send({
      from: emailFrom,
      to: [emailDestinatario],
      subject: emailLettore.subject,
      html: emailLettore.html,
      replyTo: "delitticondiletto@gmail.com",
    });

    if (resendError) {
      console.error("[verifica-delitto] Resend error (lettore):", resendError);
      return NextResponse.json(
        { errore: "Impossibile inviare l'email al lettore. Riprova più tardi." },
        { status: 502 }
      );
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Errore invio email lettore";
    console.error("[verifica-delitto] Exception (lettore):", msg);
    return NextResponse.json({ errore: msg }, { status: 500 });
  }

  /* ── 7. Invio email di REPORT all'amministratore ── */
  const emailReport = buildEmailReport(
    emailDestinatario,
    esito,
    sospettatiSelezionati,
    dinamica ?? ""
  );

  try {
    const { error: reportError } = await resend.emails.send({
      from: emailFrom,
      to: ["delitticondiletto@gmail.com"],
      subject: emailReport.subject,
      html: emailReport.html,
    });

    if (reportError) {
      // Log ma non blocca la risposta: l'email al lettore è già partita
      console.error("[verifica-delitto] Resend error (report):", reportError);
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Errore invio report";
    console.error("[verifica-delitto] Exception (report):", msg);
    // Non blocca: l'email al lettore è già stata inviata con successo
  }

  /* ── 8. Risposta al client ── */
  return NextResponse.json(
    {
      esito,             // "Sbagliata" | "Semi-Corretta" | "Vittoria Perfetta"
      keywordsContate,   // utile per debug
      messaggio: "Email inviata con successo. Controlla la tua casella di posta.",
    },
    { status: 200 }
  );
}

/* Blocca GET e altri metodi non supportati */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ errore: "Metodo non supportato." }, { status: 405 });
}
