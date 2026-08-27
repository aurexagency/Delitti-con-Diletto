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

/** I 3 possibili scenari di risposta */
type Scenario = "ERRORE" | "SEMI_CORRETTA" | "PERFETTA";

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
   TEMPLATE EMAIL — Base condivisa (wrapper HTML)
═══════════════════════════════════════════════════════════ */

/**
 * Costruisce il wrapper HTML condiviso da tutti i template.
 * Stile "Quiet Luxury" teatrale: sfondo bordeaux, dettagli oro, font serif.
 */
function htmlWrapper(body: string): string {
  return /* html */ `
<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Delitti Con Diletto</title>
</head>
<body style="margin:0;padding:0;background-color:#1a0507;font-family:Georgia,'Times New Roman',serif;">

  <!-- Wrapper centrato -->
  <table role="presentation" cellpadding="0" cellspacing="0"
    style="width:100%;max-width:620px;margin:40px auto;background-color:#390a15;border:1px solid #5a1020;border-radius:2px;">

    <!-- Header -->
    <tr>
      <td style="padding:36px 48px 24px;text-align:center;border-bottom:1px solid #5a1020;">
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

    <!-- Corpo dinamico -->
    <tr>
      <td style="padding:40px 48px;">
        ${body}
      </td>
    </tr>

    <!-- Footer -->
    <tr>
      <td style="padding:24px 48px 36px;text-align:center;border-top:1px solid #5a1020;">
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
}

/* ═══════════════════════════════════════════════════════════
   TEMPLATE EMAIL — CASO A: Risposta Sbagliata
═══════════════════════════════════════════════════════════ */

function emailCasoA(nome: string, urlCapitolo: string): { subject: string; html: string } {
  const subject = "🔍 Il caso è ancora aperto — Delitti Con Diletto";

  const body = /* html */ `
    <!-- Icona decorativa -->
    <p style="text-align:center;margin:0 0 28px;font-size:32px;letter-spacing:0.1em;">🔎</p>

    <!-- Titolo sezione -->
    <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:18px;font-weight:400;
               letter-spacing:0.25em;text-transform:uppercase;color:#c59507;text-align:center;">
      L'Indagine è ancora aperta
    </h2>
    <div style="margin:0 auto 32px;width:60px;height:1px;background-color:#c59507;opacity:0.4;"></div>

    <!-- Testo -->
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.8;">
      Gentile <strong style="color:#fef8e6;">${nome}</strong>,
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      L'ombra dell'assassino è ancora là fuori, tra i corridoi del castello. La tua accusa ha puntato nella 
      direzione sbagliata, e il vero colpevole si è eclissato nell'oscurità, ridendo sotto i baffi.
    </p>
    <p style="margin:0 0 32px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Non scoraggiarti, detective. Ogni grande investigatore ha segnato il passo prima di trovare la verità. 
      Rileggi l'ultimo capitolo con occhi nuovi: il Dragone custodisce ancora i suoi segreti.
    </p>

    <!-- CTA -->
    <div style="text-align:center;margin:40px 0 8px;">
      <a href="${urlCapitolo}"
        style="display:inline-block;padding:14px 36px;font-family:Georgia,serif;
               font-size:11px;letter-spacing:0.3em;text-transform:uppercase;
               color:#1a0507;background-color:#c59507;text-decoration:none;
               border-radius:1px;">
        Rileggi l'Ultimo Capitolo
      </a>
    </div>
    <p style="text-align:center;margin:16px 0 0;font-size:10px;letter-spacing:0.2em;
              text-transform:uppercase;color:#fef8e6;opacity:0.3;">
      — la verità è lì, nascosta tra le righe —
    </p>
  `;

  return { subject, html: htmlWrapper(body) };
}

/* ═══════════════════════════════════════════════════════════
   TEMPLATE EMAIL — CASO B: Risposta Semi-Corretta
═══════════════════════════════════════════════════════════ */

function emailCasoB(nome: string, urlCapitolo: string): { subject: string; html: string } {
  const subject = "🕯️ L'istinto giusto, la nebbia ancora fitta — Delitti Con Diletto";

  const body = /* html */ `
    <!-- Icona decorativa -->
    <p style="text-align:center;margin:0 0 28px;font-size:32px;letter-spacing:0.1em;">🕯️</p>

    <!-- Titolo sezione -->
    <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:18px;font-weight:400;
               letter-spacing:0.25em;text-transform:uppercase;color:#c59507;text-align:center;">
      Ci sei quasi, Detective
    </h2>
    <div style="margin:0 auto 32px;width:60px;height:1px;background-color:#c59507;opacity:0.4;"></div>

    <!-- Testo -->
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.8;">
      Gentile <strong style="color:#fef8e6;">${nome}</strong>,
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Il tuo istinto investigativo ha colpito nel segno: i colpevoli che hai indicato sono quelli giusti. 
      La tua sensibilità narrativa ti ha portato sulla pista corretta.
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Eppure la tua ricostruzione dei fatti rimane <em style="color:#c59507;">nebulosa</em>. 
      Hai trovato i volti della colpa, ma la dinamica del delitto, i moventi, i dettagli che 
      incastrano definitivamente ogni pezzo — quelli rimangono ancora nell'ombra.
    </p>
    <p style="margin:0 0 32px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Rileggi l'ultimo capitolo. Questa volta cerca il <em style="color:#c59507;">come</em>, non solo il <em style="color:#c59507;">chi</em>.
    </p>

    <!-- CTA -->
    <div style="text-align:center;margin:40px 0 8px;">
      <a href="${urlCapitolo}"
        style="display:inline-block;padding:14px 36px;font-family:Georgia,serif;
               font-size:11px;letter-spacing:0.3em;text-transform:uppercase;
               color:#1a0507;background-color:#c59507;text-decoration:none;
               border-radius:1px;">
        Rileggi l'Ultimo Capitolo
      </a>
    </div>
    <p style="text-align:center;margin:16px 0 0;font-size:10px;letter-spacing:0.2em;
              text-transform:uppercase;color:#fef8e6;opacity:0.3;">
      — la nebbia si dirada per chi cerca davvero —
    </p>
  `;

  return { subject, html: htmlWrapper(body) };
}

/* ═══════════════════════════════════════════════════════════
   TEMPLATE EMAIL — CASO C: Risposta Perfetta
═══════════════════════════════════════════════════════════ */

function emailCasoC(
  nome: string,
  urlCapitolo: string,
  codiceSconto: string
): { subject: string; html: string } {
  const subject = "🏆 Caso risolto — Hai sconfitto il Dragone!";

  const body = /* html */ `
    <!-- Icona decorativa -->
    <p style="text-align:center;margin:0 0 28px;font-size:32px;letter-spacing:0.1em;">🐉</p>

    <!-- Titolo sezione -->
    <h2 style="margin:0 0 8px;font-family:Georgia,serif;font-size:18px;font-weight:400;
               letter-spacing:0.25em;text-transform:uppercase;color:#c59507;text-align:center;">
      Caso Risolto — Bravo Detective!
    </h2>
    <div style="margin:0 auto 32px;width:60px;height:1px;background-color:#c59507;opacity:0.4;"></div>

    <!-- Testo -->
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.8;">
      Gentile <strong style="color:#fef8e6;">${nome}</strong>,
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Eccezionale. Il Dragone è stato sconfitto. La tua mente analitica ha squarciato il velo del mistero 
      e ricostruito il delitto con una precisione che lascia senza parole.
    </p>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Hai identificato i colpevoli <em style="color:#c59507;">e</em> hai compreso la dinamica esatta 
      del delitto — i moventi, i dettagli, la catena di eventi. Sei un detective di razza.
    </p>
    <p style="margin:0 0 40px;font-size:15px;line-height:1.9;color:#fef8e6;opacity:0.7;">
      Come segno del nostro rispetto per il tuo ingegno, ti offriamo un regalo esclusivo.
    </p>

    <!-- Riquadro codice sconto -->
    <div style="background-color:#1a0507;border:1px solid #c59507;border-radius:2px;
                padding:28px;text-align:center;margin:0 0 40px;">
      <p style="margin:0 0 10px;font-size:10px;letter-spacing:0.35em;text-transform:uppercase;
                color:#c59507;opacity:0.7;">
        Il tuo codice sconto esclusivo
      </p>
      <p style="margin:0;font-family:Georgia,serif;font-size:28px;font-weight:400;
                letter-spacing:0.3em;text-transform:uppercase;color:#f6bb09;">
        ${codiceSconto}
      </p>
      <p style="margin:10px 0 0;font-size:10px;letter-spacing:0.2em;text-transform:uppercase;
                color:#fef8e6;opacity:0.35;">
        — da usare sul nostro sito —
      </p>
    </div>

    <!-- CTA -->
    <div style="text-align:center;margin:0 0 8px;">
      <a href="${urlCapitolo}"
        style="display:inline-block;padding:14px 36px;font-family:Georgia,serif;
               font-size:11px;letter-spacing:0.3em;text-transform:uppercase;
               color:#1a0507;background-color:#c59507;text-decoration:none;
               border-radius:1px;">
        Scopri l'Ultimo Capitolo
      </a>
    </div>
    <p style="text-align:center;margin:16px 0 0;font-size:10px;letter-spacing:0.2em;
              text-transform:uppercase;color:#fef8e6;opacity:0.3;">
      — il Dragone è caduto, il detective è immortale —
    </p>
  `;

  return { subject, html: htmlWrapper(body) };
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
    nomeDestinatario = "Detective",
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
  let urlCapitolo: string;
  let codiceSconto: string;
  let emailFrom: string;

  try {
    soluzione    = envToArray("SOLUZIONE_DELITTO_DRAGONE");
    keywords     = envToArray("KEYWORDS_DRAGONE");
    urlCapitolo  = envString("URL_ULTIMO_CAPITOLO_DRAGONE");
    codiceSconto = envString("CODICE_SCONTO_VITTORIA");
    emailFrom    = envString("EMAIL_FROM");
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Errore ENV";
    console.error("[verifica-delitto] ENV error:", msg);
    return NextResponse.json({ errore: msg }, { status: 500 });
  }

  /* ── 4. FASE 1 — Validazione sospettati ── */
  const colpevoliEsatti = validaSospettati(sospettatiSelezionati, soluzione);

  /* ── 5. FASE 2 — Keyword matching sulla dinamica (solo se colpevoli esatti) ── */
  const SOGLIA_PERFETTA = 3; // numero minimo di keyword per la vittoria
  let scenario: Scenario;
  let keywordsContate = 0;

  if (!colpevoliEsatti) {
    // CASO A — sospettati sbagliati
    scenario = "ERRORE";
  } else {
    keywordsContate = contaKeywords(dinamica ?? "", keywords);
    scenario = keywordsContate >= SOGLIA_PERFETTA ? "PERFETTA" : "SEMI_CORRETTA";
  }

  /* ── 6. Selezione template email in base allo scenario ── */
  let emailPayload: { subject: string; html: string };

  switch (scenario) {
    case "ERRORE":
      emailPayload = emailCasoA(nomeDestinatario, urlCapitolo);
      break;
    case "SEMI_CORRETTA":
      emailPayload = emailCasoB(nomeDestinatario, urlCapitolo);
      break;
    case "PERFETTA":
      emailPayload = emailCasoC(nomeDestinatario, urlCapitolo, codiceSconto);
      break;
  }

  /* ── 7. Invio email tramite Resend ── */
  try {
    const { error: resendError } = await resend.emails.send({
      from:     emailFrom,
      to:       [emailDestinatario],
      subject:  emailPayload.subject,
      html:     emailPayload.html,
      // [MODIFICA] reply_to statico: le eventuali risposte del lettore
      // arrivano direttamente alla casella privata dell'autore,
      // senza esporre l'indirizzo mittente configurato via ENV.
      reply_to: "delitticondiletto@gmail.com",
    });

    if (resendError) {
      console.error("[verifica-delitto] Resend error:", resendError);
      return NextResponse.json(
        { errore: "Impossibile inviare l'email. Riprova più tardi." },
        { status: 502 }
      );
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "Errore invio email";
    console.error("[verifica-delitto] Exception:", msg);
    return NextResponse.json({ errore: msg }, { status: 500 });
  }

  /* ── 8. Risposta al client ── */
  return NextResponse.json(
    {
      scenario,          // "ERRORE" | "SEMI_CORRETTA" | "PERFETTA"
      keywordsContate,   // utile per debug
      messaggio: {
        ERRORE:       "Accusa sbagliata. Email inviata con il link all'ultimo capitolo.",
        SEMI_CORRETTA:"Colpevoli corretti, dinamica povera. Email di congratulazioni parziali inviata.",
        PERFETTA:     "Risposta perfetta! Email con codice sconto inviata.",
      }[scenario],
    },
    { status: 200 }
  );
}

/* Blocca GET e altri metodi non supportati */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({ errore: "Metodo non supportato." }, { status: 405 });
}
