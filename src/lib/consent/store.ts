import { updateConsentMode } from "./consent-mode";
import { readStoredConsent, writeStoredConsent } from "./storage";
import type { ConsentPreferences } from "./types";

export type ConsentSnapshot = {
  /** False até a primeira leitura no cliente (evita mismatch de hidratação). */
  ready: boolean;
  preferences: ConsentPreferences | null;
};

type Listener = () => void;

const listeners = new Set<Listener>();

let snapshot: ConsentSnapshot = {
  ready: false,
  preferences: null,
};

/**
 * Snapshot de servidor/hidratação — referência única exigida pelo useSyncExternalStore.
 * Retornar um objeto novo a cada chamada causa loop infinito no React.
 */
const CONSENT_SERVER_SNAPSHOT: ConsentSnapshot = {
  ready: false,
  preferences: null,
};

/**
 * Notifica assinantes do store de consentimento.
 */
function emit(): void {
  for (const listener of listeners) {
    listener();
  }
}

/**
 * Lê o localStorage uma vez e marca o store como pronto.
 */
function hydrateFromStorage(): void {
  if (snapshot.ready || typeof window === "undefined") return;

  const stored = readStoredConsent();
  const preferences = stored
    ? { analytics: stored.analytics, advertising: stored.advertising }
    : null;

  snapshot = { ready: true, preferences };

  if (preferences) {
    updateConsentMode(preferences);
  }
}

/**
 * Assina mudanças do store (API do useSyncExternalStore).
 */
export function subscribeConsent(listener: Listener): () => void {
  listeners.add(listener);

  if (typeof window !== "undefined" && !snapshot.ready) {
    queueMicrotask(() => {
      hydrateFromStorage();
      emit();
    });
  }

  return () => {
    listeners.delete(listener);
  };
}

/**
 * Snapshot atual no cliente.
 */
export function getConsentSnapshot(): ConsentSnapshot {
  return snapshot;
}

/**
 * Snapshot estável no servidor (e na hidratação inicial).
 * Sempre a mesma referência (contrato do useSyncExternalStore).
 */
export function getConsentServerSnapshot(): ConsentSnapshot {
  return CONSENT_SERVER_SNAPSHOT;
}

/**
 * Persiste preferências, atualiza Consent Mode e notifica a UI.
 */
export function commitConsentPreferences(preferences: ConsentPreferences): void {
  writeStoredConsent(preferences);
  updateConsentMode(preferences);
  snapshot = { ready: true, preferences };
  emit();
}

/**
 * Reinicia o store em memória (somente testes unitários).
 */
export function resetConsentStoreForTests(): void {
  snapshot = { ready: false, preferences: null };
}
