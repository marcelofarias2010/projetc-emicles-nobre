import { getConsentSnapshot } from "@/lib/consent";
import type { AnalyticsEventMap, AnalyticsEventName } from "./types";

/**
 * Indica se o consentimento analítico atual autoriza envio ao dataLayer.
 */
export function isAnalyticsAllowed(): boolean {
  if (typeof window === "undefined") return false;
  const snapshot = getConsentSnapshot();
  return Boolean(snapshot.ready && snapshot.preferences?.analytics);
}

/**
 * Empurra um payload genérico ao dataLayer sem lançar erros.
 */
export function pushToDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
  } catch {
    // Ambiente restrito — ignora falha de push.
  }
}

/**
 * Envia um evento tipado ao dataLayer somente com analytics concedido.
 * Não enfileira eventos para envio posterior (sem retroativo).
 *
 * @returns true se o evento foi enviado.
 */
export function trackEvent<E extends AnalyticsEventName>(
  name: E,
  params: AnalyticsEventMap[E],
): boolean {
  if (!isAnalyticsAllowed()) return false;
  pushToDataLayer({ event: name, ...params });
  return true;
}

/** Resposta tipada da API de contato (sem PII). */
export type ContactApiResult = {
  ok?: boolean;
  /** Presente somente em envio real aceito (ausente no honeypot). */
  delivered?: boolean;
  message?: string;
  error?: string;
};

/**
 * Indica sucesso visual da UI (usuário legítimo ou honeypot silencioso).
 */
export function isContactUiSuccess(
  responseOk: boolean,
  result: ContactApiResult,
): boolean {
  return responseOk && result.ok === true;
}

/**
 * Confirma se a resposta autoriza o evento de conversão.
 * Exige `delivered: true` — honeypot retorna ok sem delivered.
 */
export function shouldTrackContactSubmit(
  responseOk: boolean,
  result: ContactApiResult,
): boolean {
  return isContactUiSuccess(responseOk, result) && result.delivered === true;
}

/**
 * Dispara `contact_form_submit` sem parâmetros pessoais.
 */
export function trackContactFormSubmitSuccess(): boolean {
  return trackEvent("contact_form_submit", {});
}
