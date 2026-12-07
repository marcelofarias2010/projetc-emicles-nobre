import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  commitConsentPreferences,
  resetConsentStoreForTests,
} from "@/lib/consent";
import { isAnalyticsAllowed } from "./track";

type TestWindow = Window & {
  dataLayer: unknown[];
  localStorage: Storage;
};

/**
 * Cria um localStorage em memória para os testes.
 */
function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? (store.get(key) as string) : null;
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
    removeItem(key: string) {
      store.delete(key);
    },
    key() {
      return null;
    },
  };
}

beforeEach(() => {
  resetConsentStoreForTests();
  const testWindow = {
    dataLayer: [] as unknown[],
    localStorage: createMemoryStorage(),
  } as unknown as TestWindow;
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    writable: true,
    value: testWindow,
  });
});

afterEach(() => {
  resetConsentStoreForTests();
  Reflect.deleteProperty(globalThis, "window");
});

describe("Vercel Analytics / consent gate", () => {
  it("sem decisão ou analytics negado: envio não autorizado", () => {
    assert.equal(isAnalyticsAllowed(), false);
    commitConsentPreferences({ analytics: false, advertising: false });
    assert.equal(isAnalyticsAllowed(), false);
  });

  it("analytics concedido autoriza envio (beforeSend / mount)", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    assert.equal(isAnalyticsAllowed(), true);
  });

  it("revogação bloqueia imediatamente novos envios", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    assert.equal(isAnalyticsAllowed(), true);
    commitConsentPreferences({ analytics: false, advertising: false });
    assert.equal(isAnalyticsAllowed(), false);
  });
});
