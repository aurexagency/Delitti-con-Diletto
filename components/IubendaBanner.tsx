/**
 * IubendaBanner — Delitti Con Diletto
 *
 * Client Component che inietta il widget CSP di Iubenda
 * tramite next/script con strategy="afterInteractive".
 *
 * Posizionato nel Root Layout, si occupa esclusivamente
 * di iniettare lo script del banner cookie senza bloccare
 * il rendering iniziale della pagina (no render-blocking).
 */

import Script from "next/script";

export default function IubendaBanner() {
  return (
    <Script
      id="iubenda-banner"
      src="https://embeds.iubenda.com/widgets/5ca5beb5-a29d-46c6-bcdd-f201e07917b9.js"
      strategy="afterInteractive"
    />
  );
}
