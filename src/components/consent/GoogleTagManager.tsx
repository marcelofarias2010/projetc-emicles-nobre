"use client";

import Script from "next/script";
import { gtmContainerId, isGtmConfigured } from "@/lib/analytics";
import { useConsent } from "./ConsentProvider";

/**
 * Monta o snippet clássico do GTM sem sobrescrever o dataLayer existente.
 * Guard `__nobreGtmLoaded` evita bootstrap duplicado (Strict Mode / reautorização).
 */
function buildGtmBootstrapScript(containerId: string): string {
  return `
(function(w,d,s,l,i){
  if (w.__nobreGtmLoaded) return;
  w.__nobreGtmLoaded = true;
  w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
  var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';
  j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
  f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${containerId}');
`.trim();
}

/**
 * Carrega o Google Tag Manager sob Basic Consent Mode.
 *
 * - Só monta o Script quando `analytics === true`.
 * - Sem decisão ou com recusa: nenhum script do GTM.
 * - Sem `<noscript>` (sem JS não há consentimento explícito).
 * - Revogação: o store já envia Consent Mode `update` → denied;
 *   se o usuário reautorizar na mesma página, o guard impede segundo `gtm.js`.
 */
export function GoogleTagManager() {
  const { preferences } = useConsent();
  const shouldLoad = isGtmConfigured() && preferences?.analytics === true;

  if (!shouldLoad) {
    return null;
  }

  return (
    <Script
      id="nobre-gtm"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: buildGtmBootstrapScript(gtmContainerId),
      }}
    />
  );
}
