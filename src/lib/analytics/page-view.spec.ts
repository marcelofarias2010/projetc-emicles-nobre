import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import {
  buildSpaPageViewPayload,
  observeSpaNavigation,
  resetSpaPageViewSessionForTests,
  sanitizePagePath,
  shouldSkipInitialSpaPageView,
  shouldTrackSpaPageView,
} from "./page-view";

beforeEach(() => {
  resetSpaPageViewSessionForTests();
});

afterEach(() => {
  resetSpaPageViewSessionForTests();
});

describe("page_view SPA helpers", () => {
  it("sanitiza query e hash para evitar parâmetros pessoais", () => {
    assert.equal(sanitizePagePath("/contato?email=a@b.com#topo"), "/contato");
    assert.equal(sanitizePagePath("/galeria?destaque=contemporaneas"), "/galeria");
  });

  it("page_view inicial não gera nobre_page_view", () => {
    assert.equal(shouldSkipInitialSpaPageView(true), true);
    assert.equal(shouldSkipInitialSpaPageView(false), false);
    assert.equal(observeSpaNavigation("/", "Home"), null);
  });

  it("navegação Home → Galeria gera nobre_page_view", () => {
    assert.equal(observeSpaNavigation("/", "Home"), null);
    assert.deepEqual(observeSpaNavigation("/galeria", "Galeria | Nobre Arts"), {
      page_path: "/galeria",
      page_title: "Galeria | Nobre Arts",
    });
  });

  it("navegação Galeria → Contato gera outro evento", () => {
    observeSpaNavigation("/", "Home");
    observeSpaNavigation("/galeria", "Galeria");
    assert.deepEqual(observeSpaNavigation("/contato", "Contato | Nobre Arts"), {
      page_path: "/contato",
      page_title: "Contato | Nobre Arts",
    });
  });

  it("remount do tracker não perde a próxima navegação", () => {
    // Inicialização na Home
    assert.equal(observeSpaNavigation("/", "Home"), null);

    // Simula remount: a sessão de módulo permanece (useRef teria resetado).
    // Reobservar a mesma rota não deve rearmar o “skip inicial”.
    assert.equal(observeSpaNavigation("/", "Home"), null);

    // A navegação seguinte ainda deve disparar.
    assert.deepEqual(observeSpaNavigation("/galeria", "Galeria"), {
      page_path: "/galeria",
      page_title: "Galeria",
    });
  });

  it("mesma rota não gera duplicidade", () => {
    observeSpaNavigation("/", "Home");
    assert.ok(observeSpaNavigation("/galeria", "Galeria"));
    assert.equal(observeSpaNavigation("/galeria", "Galeria"), null);
    assert.equal(shouldTrackSpaPageView("/galeria", "/galeria"), false);
  });

  it("monta payload sem query string", () => {
    assert.deepEqual(buildSpaPageViewPayload("/obra/vida?ref=x", "Vida | Nobre Arts"), {
      page_path: "/obra/vida",
      page_title: "Vida | Nobre Arts",
    });
  });
});
