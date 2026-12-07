export {
  CONSENT_STORAGE_KEY,
  CONSENT_VERSION,
  CONSENT_WAIT_FOR_UPDATE_MS,
  DENIED_PREFERENCES,
  GRANTED_PREFERENCES,
} from "./constants";
export {
  buildConsentDefaultsInlineScript,
  ensureGtagStub,
  preferencesToConsentMode,
  setConsentDefaults,
  updateConsentMode,
} from "./consent-mode";
export {
  commitConsentPreferences,
  getConsentServerSnapshot,
  getConsentSnapshot,
  resetConsentStoreForTests,
  subscribeConsent,
  type ConsentSnapshot,
} from "./store";
export { clearStoredConsent, readStoredConsent, writeStoredConsent } from "./storage";
export type {
  ConsentModeState,
  ConsentPreferences,
  StoredConsent,
} from "./types";
