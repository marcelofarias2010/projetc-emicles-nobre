/** Preferências opcionais de cookies do visitante. */
export type ConsentPreferences = {
  /** Cookies analíticos (ex.: GA4 via GTM). */
  analytics: boolean;
  /** Cookies publicitários / remarketing. */
  advertising: boolean;
};

/** Decisão persistida: preferências + metadados de versão. */
export type StoredConsent = ConsentPreferences & {
  /** Versão do esquema de storage. */
  version: number;
  /** Momento da decisão (ISO 8601). */
  updatedAt: string;
};

/** Estado do Consent Mode v2 enviado ao dataLayer. */
export type ConsentModeState = {
  analytics_storage: "granted" | "denied";
  ad_storage: "granted" | "denied";
  ad_user_data: "granted" | "denied";
  ad_personalization: "granted" | "denied";
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    /** True após o bootstrap do GTM desta página (anti-duplicação). */
    __nobreGtmLoaded?: boolean;
  }
}

export {};
