import {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  CONSENT_WAIT_FOR_UPDATE_MS,
} from "./constants";
import type { ConsentModeState, ConsentPreferences } from "./types";

/**
 * Converte preferências do site no formato do Google Consent Mode v2.
 */
export function preferencesToConsentMode(preferences: ConsentPreferences): ConsentModeState {
  const analytics = preferences.analytics ? "granted" : "denied";
  const advertising = preferences.advertising ? "granted" : "denied";

  return {
    analytics_storage: analytics,
    ad_storage: advertising,
    ad_user_data: advertising,
    ad_personalization: advertising,
  };
}

/**
 * Garante `dataLayer` e a função `gtag` no `window` sem carregar tags externas.
 * Usa `arguments` (formato esperado pelo Consent Mode / gtag).
 */
export function ensureGtagStub(): void {
  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // Função clássica do gtag: dataLayer recebe o objeto Arguments.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
}

/**
 * Publica o estado padrão do Consent Mode (sempre negado para opcionais).
 * Deve rodar antes de qualquer tag não essencial (ex.: GTM futuro).
 */
export function setConsentDefaults(): void {
  ensureGtagStub();
  window.gtag?.("consent", "default", {
    ...preferencesToConsentMode({ analytics: false, advertising: false }),
    wait_for_update: CONSENT_WAIT_FOR_UPDATE_MS,
  });
}

/**
 * Atualiza o Consent Mode após a escolha do visitante.
 */
export function updateConsentMode(preferences: ConsentPreferences): void {
  ensureGtagStub();
  window.gtag?.("consent", "update", preferencesToConsentMode(preferences));
}

/**
 * Script inline para o `<head>`: defaults negados + update imediato se já houver decisão.
 * Evita condição de corrida quando o GTM for instalado na etapa seguinte.
 */
export function buildConsentDefaultsInlineScript(): string {
  return `
(function(){
  window.dataLayer = window.dataLayer || [];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag = gtag;
  gtag('consent','default',{
    analytics_storage:'denied',
    ad_storage:'denied',
    ad_user_data:'denied',
    ad_personalization:'denied',
    wait_for_update:${CONSENT_WAIT_FOR_UPDATE_MS}
  });
  try {
    var raw = localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)});
    if (!raw) return;
    var prefs = JSON.parse(raw);
    if (!prefs || prefs.version !== ${CONSENT_VERSION}) return;
    gtag('consent','update',{
      analytics_storage: prefs.analytics ? 'granted' : 'denied',
      ad_storage: prefs.advertising ? 'granted' : 'denied',
      ad_user_data: prefs.advertising ? 'granted' : 'denied',
      ad_personalization: prefs.advertising ? 'granted' : 'denied'
    });
  } catch (e) {}
})();`.trim();
}
