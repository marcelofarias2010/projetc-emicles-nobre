"use client";

import { useConsent } from "./ConsentProvider";

type Props = {
  className?: string;
};

/**
 * Abre o painel de preferências de cookies a partir do rodapé.
 */
export function ManageCookiesButton({ className = "" }: Props) {
  const { openPreferences } = useConsent();

  return (
    <button
      type="button"
      onClick={openPreferences}
      className={className}
    >
      Gerenciar cookies
    </button>
  );
}
