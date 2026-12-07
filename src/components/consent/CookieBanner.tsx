"use client";

import { useEffect, useId, useRef } from "react";
import { DENIED_PREFERENCES, type ConsentPreferences } from "@/lib/consent";
import { useConsent } from "./ConsentProvider";
import { CookiePreferencesPanel } from "./CookiePreferencesPanel";

/**
 * Banner de consentimento discreto, alinhado à identidade da galeria.
 */
export function CookieBanner() {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const {
    preferences,
    bannerVisible,
    preferencesOpen,
    acceptAll,
    rejectOptional,
    savePreferences,
    openPreferences,
    closePreferences,
  } = useConsent();

  const draft: ConsentPreferences = preferences ?? DENIED_PREFERENCES;

  useEffect(() => {
    if (!bannerVisible || !preferencesOpen) return;
    panelRef.current?.focus();
  }, [bannerVisible, preferencesOpen]);

  if (!bannerVisible) return null;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[90] p-3 md:p-5"
      role="dialog"
      aria-modal="false"
      aria-labelledby={titleId}
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        className="mx-auto max-w-3xl border border-line bg-bg-elevated text-ink shadow-[0_-8px_32px_rgba(26,23,20,0.08)] outline-none"
      >
        <div className="px-4 py-4 md:px-6 md:py-5">
          <p
            id={titleId}
            className="text-lg tracking-tight"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Cookies e privacidade
          </p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
            Usamos cookies essenciais para o funcionamento do site e, somente com
            a sua autorização, cookies analíticos e publicitários para entender o
            interesse pela galeria e apoiar futuras campanhas. Você pode aceitar,
            recusar os opcionais ou personalizar a qualquer momento.
          </p>

          {!preferencesOpen && (
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={acceptAll}
                className="bg-copper px-4 py-2.5 text-sm text-white transition hover:bg-[#8f4e31]"
              >
                Aceitar todos
              </button>
              <button
                type="button"
                onClick={rejectOptional}
                className="border border-line bg-bg px-4 py-2.5 text-sm text-ink transition hover:border-ink"
              >
                Recusar opcionais
              </button>
              <button
                type="button"
                onClick={openPreferences}
                className="px-4 py-2.5 text-sm text-ink-muted underline-offset-4 transition hover:text-ink hover:underline"
              >
                Personalizar
              </button>
            </div>
          )}

          {preferencesOpen && (
            <CookiePreferencesPanel
              key={`prefs-${draft.analytics}-${draft.advertising}`}
              initial={draft}
              onSave={savePreferences}
              onCancel={closePreferences}
            />
          )}
        </div>
      </div>
    </div>
  );
}
