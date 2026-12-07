import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getConsentServerSnapshot } from "./store";

describe("getConsentServerSnapshot", () => {
  it("retorna a mesma referência em chamadas consecutivas", () => {
    const first = getConsentServerSnapshot();
    const second = getConsentServerSnapshot();
    assert.equal(first, second);
    assert.deepEqual(first, { ready: false, preferences: null });
  });
});
