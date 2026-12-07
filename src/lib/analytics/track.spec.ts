import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  commitConsentPreferences,
  resetConsentStoreForTests,
} from "@/lib/consent";
import {
  isAnalyticsAllowed,
  observeSpaNavigation,
  resetSpaPageViewSessionForTests,
  shouldTrackContactSubmit,
  trackArtworkView,
  trackContactFormSubmitSuccess,
  trackEvent,
} from "./index";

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

/**
 * Instala um `window` mínimo com dataLayer.
 */
function installTestWindow(): TestWindow {
  const testWindow = {
    dataLayer: [] as unknown[],
    localStorage: createMemoryStorage(),
    gtag: undefined,
  } as unknown as TestWindow;
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    writable: true,
    value: testWindow,
  });
  return testWindow;
}

/**
 * Retorna apenas pushes de eventos analíticos (ignora consent Arguments).
 */
function analyticsEvents(): Array<Record<string, unknown>> {
  return (window.dataLayer ?? []).filter(
    (item): item is Record<string, unknown> =>
      typeof item === "object" &&
      item !== null &&
      "event" in item &&
      typeof (item as { event: unknown }).event === "string",
  );
}

/**
 * Limpa o dataLayer após updates de Consent Mode.
 */
function clearDataLayer(): void {
  if (window.dataLayer) {
    window.dataLayer.length = 0;
  }
}

beforeEach(() => {
  resetConsentStoreForTests();
  resetSpaPageViewSessionForTests();
  installTestWindow();
});

afterEach(() => {
  resetConsentStoreForTests();
  resetSpaPageViewSessionForTests();
  Reflect.deleteProperty(globalThis, "window");
});

/**
 * Simula o SpaPageViewTracker: observa a rota e só então chama trackEvent.
 */
function trackObservedNavigation(pathname: string, pageTitle: string): boolean {
  const payload = observeSpaNavigation(pathname, pageTitle);
  if (!payload) return false;
  return trackEvent("nobre_page_view", payload);
}

describe("trackEvent / consentimento", () => {
  it("envia evento quando analytics está concedido", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    const sent = trackEvent("whatsapp_click", { link_location: "footer" });
    assert.equal(sent, true);
    assert.equal(isAnalyticsAllowed(), true);
    assert.deepEqual(analyticsEvents().at(-1), {
      event: "whatsapp_click",
      link_location: "footer",
    });
  });

  it("bloqueia evento quando analytics está negado", () => {
    commitConsentPreferences({ analytics: false, advertising: false });
    clearDataLayer();
    const sent = trackEvent("instagram_click", { link_location: "contact" });
    assert.equal(sent, false);
    assert.equal(analyticsEvents().length, 0);
  });

  it("bloqueia eventos após revogação", () => {
    commitConsentPreferences({ analytics: true, advertising: true });
    clearDataLayer();
    assert.equal(trackEvent("whatsapp_click", { link_location: "footer" }), true);
    commitConsentPreferences({ analytics: false, advertising: false });
    clearDataLayer();
    assert.equal(trackEvent("whatsapp_click", { link_location: "footer" }), false);
    assert.equal(analyticsEvents().length, 0);
  });

  it("não envia eventos retroativos após aceitar", () => {
    assert.equal(trackEvent("whatsapp_click", { link_location: "footer" }), false);
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(analyticsEvents().length, 0);
    assert.equal(trackEvent("whatsapp_click", { link_location: "footer" }), true);
    assert.equal(analyticsEvents().length, 1);
  });

  it("envia parâmetros corretos sem PII", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    trackEvent("nobre_page_view", {
      page_path: "/galeria",
      page_title: "Galeria | Nobre Arts",
    });
    trackEvent("artwork_view", {
      artwork_name: "Escultura em bronze",
      artwork_category: "Bronze e Cobre",
    });
    trackContactFormSubmitSuccess();

    const events = analyticsEvents();
    assert.equal(events.some((e) => "email" in e || "name" in e || "message" in e), false);
    assert.deepEqual(events[0], {
      event: "nobre_page_view",
      page_path: "/galeria",
      page_title: "Galeria | Nobre Arts",
    });
    assert.deepEqual(events[1], {
      event: "artwork_view",
      artwork_name: "Escultura em bronze",
      artwork_category: "Bronze e Cobre",
    });
    assert.deepEqual(events[2], { event: "contact_form_submit" });
  });

  it("rastreia clique no WhatsApp", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(trackEvent("whatsapp_click", { link_location: "contact" }), true);
    assert.equal(analyticsEvents().length, 1);
  });

  it("rastreia clique no Instagram", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(trackEvent("instagram_click", { link_location: "footer" }), true);
    assert.equal(analyticsEvents().length, 1);
  });

  it("rastreia visualização de obra", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(trackArtworkView("Vida", "Concreto"), true);
    assert.equal(analyticsEvents().length, 1);
  });
});

describe("nobre_page_view + consentimento", () => {
  it("Home → Galeria gera nobre_page_view com analytics concedido", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(trackObservedNavigation("/", "Home"), false);
    assert.equal(trackObservedNavigation("/galeria", "Galeria"), true);
    assert.deepEqual(analyticsEvents().at(-1), {
      event: "nobre_page_view",
      page_path: "/galeria",
      page_title: "Galeria",
    });
  });

  it("consentimento negado impede nobre_page_view", () => {
    commitConsentPreferences({ analytics: false, advertising: false });
    clearDataLayer();
    trackObservedNavigation("/", "Home");
    assert.equal(trackObservedNavigation("/galeria", "Galeria"), false);
    assert.equal(analyticsEvents().length, 0);
  });

  it("revogação impede eventos SPA subsequentes", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    trackObservedNavigation("/", "Home");
    assert.equal(trackObservedNavigation("/galeria", "Galeria"), true);
    commitConsentPreferences({ analytics: false, advertising: false });
    clearDataLayer();
    assert.equal(trackObservedNavigation("/contato", "Contato"), false);
    assert.equal(analyticsEvents().length, 0);
  });
});

describe("contact_form_submit", () => {
  it("envio real válido gera um evento", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(shouldTrackContactSubmit(true, { ok: true, delivered: true }), true);
    assert.equal(trackContactFormSubmitSuccess(), true);
    assert.equal(analyticsEvents().length, 1);
    assert.deepEqual(analyticsEvents()[0], { event: "contact_form_submit" });
  });

  it("honeypot (ok sem delivered) não gera evento", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    assert.equal(shouldTrackContactSubmit(true, { ok: true }), false);
    assert.equal(
      shouldTrackContactSubmit(true, {
        ok: true,
        message: "Mensagem enviada com sucesso. Em breve entraremos em contato.",
      }),
      false,
    );
    assert.equal(analyticsEvents().length, 0);
  });

  it("erro de validação / API não gera evento", () => {
    assert.equal(shouldTrackContactSubmit(false, { ok: false }), false);
    assert.equal(shouldTrackContactSubmit(true, { ok: false }), false);
    assert.equal(shouldTrackContactSubmit(false, { ok: true, delivered: true }), false);
    assert.equal(shouldTrackContactSubmit(true, { ok: false, error: "Falha" }), false);

    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    if (shouldTrackContactSubmit(false, { ok: false })) {
      trackContactFormSubmitSuccess();
    }
    assert.equal(analyticsEvents().length, 0);
  });

  it("não dispara evento duplicado no mesmo sucesso lógico", () => {
    commitConsentPreferences({ analytics: true, advertising: false });
    clearDataLayer();
    const result = { ok: true as const, delivered: true as const };
    if (shouldTrackContactSubmit(true, result)) {
      trackContactFormSubmitSuccess();
    }
    assert.equal(analyticsEvents().length, 1);
  });
});
