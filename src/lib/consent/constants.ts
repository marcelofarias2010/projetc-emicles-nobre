import type { ConsentPreferences } from "./types";

/** Chave de persistência no localStorage. */
export const CONSENT_STORAGE_KEY = "nobre-arts-consent-v1";

/** Versão do esquema persistido (incrementar ao mudar o formato). */
export const CONSENT_VERSION = 1;

/**
 * Tempo (ms) que o Consent Mode aguarda por um `update` antes de aplicar defaults.
 * Reduz condição de corrida com tags futuras (GTM).
 */
export const CONSENT_WAIT_FOR_UPDATE_MS = 500;

/** Preferências quando o visitante recusa cookies opcionais. */
export const DENIED_PREFERENCES: ConsentPreferences = {
  analytics: false,
  advertising: false,
};

/** Preferências quando o visitante aceita todos os opcionais. */
export const GRANTED_PREFERENCES: ConsentPreferences = {
  analytics: true,
  advertising: true,
};
