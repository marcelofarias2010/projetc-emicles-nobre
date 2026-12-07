"use client";

import { useId, useState } from "react";
import type { ConsentPreferences } from "@/lib/consent";

type Props = {
  initial: ConsentPreferences;
  onSave: (preferences: ConsentPreferences) => void;
  onCancel: () => void;
};

/**
 * Painel para personalizar cookies analíticos e publicitários.
 * Cookies essenciais permanecem sempre ativos e não são desligáveis.
 */
export function CookiePreferencesPanel({ initial, onSave, onCancel }: Props) {
  const titleId = useId();
  const [analytics, setAnalytics] = useState(initial.analytics);
  const [advertising, setAdvertising] = useState(initial.advertising);

  return (
    <div
      className="mt-5 border-t border-line pt-5"
      role="region"
      aria-labelledby={titleId}
    >
      <h3
        id={titleId}
        className="text-base tracking-tight text-ink"
        style={{ fontFamily: "var(--font-display), serif" }}
      >
        Preferências de cookies
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        Escolha quais categorias opcionais deseja permitir. Cookies essenciais
        permanecem ativos para o funcionamento básico do site.
      </p>

      <ul className="mt-5 space-y-4">
        <li className="flex items-start justify-between gap-4 border border-line bg-bg px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink">Essenciais</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Necessários para segurança, navegação e lembrar suas preferências
              de cookies. Sempre ativos.
            </p>
          </div>
          <span className="shrink-0 pt-0.5 text-xs uppercase tracking-[0.14em] text-ink-muted">
            Sempre on
          </span>
        </li>

        <li className="flex items-start justify-between gap-4 border border-line bg-bg px-4 py-3">
          <div className="min-w-0">
            <label htmlFor="consent-analytics" className="text-sm font-medium text-ink">
              Analíticos
            </label>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Ajudam a entender visitas e uso das páginas, de forma agregada,
              para melhorar a experiência da galeria.
            </p>
          </div>
          <input
            id="consent-analytics"
            type="checkbox"
            checked={analytics}
            onChange={(event) => setAnalytics(event.target.checked)}
            className="mt-1 h-4 w-4 accent-[var(--copper)]"
          />
        </li>

        <li className="flex items-start justify-between gap-4 border border-line bg-bg px-4 py-3">
          <div className="min-w-0">
            <label htmlFor="consent-advertising" className="text-sm font-medium text-ink">
              Publicitários
            </label>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">
              Permitem medir e personalizar campanhas futuras. Permanecem
              desativados até que você autorize.
            </p>
          </div>
          <input
            id="consent-advertising"
            type="checkbox"
            checked={advertising}
            onChange={(event) => setAdvertising(event.target.checked)}
            className="mt-1 h-4 w-4 accent-[var(--copper)]"
          />
        </li>
      </ul>

      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="border border-line bg-transparent px-4 py-2.5 text-sm text-ink transition hover:border-ink"
        >
          Cancelar
        </button>
        <button
          type="button"
          onClick={() => onSave({ analytics, advertising })}
          className="bg-copper px-4 py-2.5 text-sm text-white transition hover:bg-[#8f4e31]"
        >
          Salvar preferências
        </button>
      </div>
    </div>
  );
}
