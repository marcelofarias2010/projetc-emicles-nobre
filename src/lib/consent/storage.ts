import { CONSENT_STORAGE_KEY, CONSENT_VERSION } from "./constants";
import type { ConsentPreferences, StoredConsent } from "./types";

/**
 * Verifica se um valor desconhecido é um registro de consentimento válido.
 */
function isStoredConsent(value: unknown): value is StoredConsent {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.version === "number" &&
    typeof record.updatedAt === "string" &&
    typeof record.analytics === "boolean" &&
    typeof record.advertising === "boolean"
  );
}

/**
 * Lê a decisão de consentimento persistida no navegador.
 * Retorna null quando não há decisão ou o storage está indisponível.
 */
export function readStoredConsent(): StoredConsent | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredConsent(parsed)) return null;
    if (parsed.version !== CONSENT_VERSION) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Persiste a decisão de consentimento no localStorage.
 */
export function writeStoredConsent(preferences: ConsentPreferences): StoredConsent {
  const stored: StoredConsent = {
    version: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    analytics: preferences.analytics,
    advertising: preferences.advertising,
  };

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Storage bloqueado (modo privado / cotas) — segue só em memória.
    }
  }

  return stored;
}

/**
 * Remove a decisão persistida (útil para testes manuais).
 */
export function clearStoredConsent(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(CONSENT_STORAGE_KEY);
  } catch {
    // ignora falha de storage
  }
}
