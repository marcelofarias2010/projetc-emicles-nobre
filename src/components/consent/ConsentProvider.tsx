"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  commitConsentPreferences,
  DENIED_PREFERENCES,
  getConsentServerSnapshot,
  getConsentSnapshot,
  GRANTED_PREFERENCES,
  subscribeConsent,
  type ConsentPreferences,
} from "@/lib/consent";

type ConsentContextValue = {
  /** Preferências atuais (null até hidratar / sem decisão). */
  preferences: ConsentPreferences | null;
  /** True quando o visitante ainda não registrou uma escolha. */
  needsDecision: boolean;
  /** Painel de personalização aberto. */
  preferencesOpen: boolean;
  /** Banner principal visível. */
  bannerVisible: boolean;
  acceptAll: () => void;
  rejectOptional: () => void;
  savePreferences: (preferences: ConsentPreferences) => void;
  openPreferences: () => void;
  closePreferences: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

type Props = {
  children: ReactNode;
};

/**
 * Estado global de consentimento: hidratação, persistência e Consent Mode.
 */
export function ConsentProvider({ children }: Props) {
  const snapshot = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  const [preferencesOpen, setPreferencesOpen] = useState(false);
  /** Força reabrir o banner mesmo com decisão prévia (via “Gerenciar cookies”). */
  const [forceBanner, setForceBanner] = useState(false);

  const preferences = snapshot.preferences;
  const needsDecision = snapshot.ready && preferences === null;
  const bannerVisible = snapshot.ready && (needsDecision || forceBanner);

  const acceptAll = useCallback(() => {
    commitConsentPreferences(GRANTED_PREFERENCES);
    setPreferencesOpen(false);
    setForceBanner(false);
  }, []);

  const rejectOptional = useCallback(() => {
    commitConsentPreferences(DENIED_PREFERENCES);
    setPreferencesOpen(false);
    setForceBanner(false);
  }, []);

  const savePreferences = useCallback((next: ConsentPreferences) => {
    commitConsentPreferences(next);
    setPreferencesOpen(false);
    setForceBanner(false);
  }, []);

  const openPreferences = useCallback(() => {
    setForceBanner(true);
    setPreferencesOpen(true);
  }, []);

  const closePreferences = useCallback(() => {
    setPreferencesOpen(false);
    if (preferences !== null) {
      setForceBanner(false);
    }
  }, [preferences]);

  const value = useMemo<ConsentContextValue>(
    () => ({
      preferences,
      needsDecision,
      preferencesOpen,
      bannerVisible,
      acceptAll,
      rejectOptional,
      savePreferences,
      openPreferences,
      closePreferences,
    }),
    [
      preferences,
      needsDecision,
      preferencesOpen,
      bannerVisible,
      acceptAll,
      rejectOptional,
      savePreferences,
      openPreferences,
      closePreferences,
    ],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

/**
 * Acessa o contexto de consentimento (deve estar sob ConsentProvider).
 */
export function useConsent(): ConsentContextValue {
  const context = useContext(ConsentContext);
  if (!context) {
    throw new Error("useConsent deve ser usado dentro de ConsentProvider.");
  }
  return context;
}
