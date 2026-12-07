import { buildConsentDefaultsInlineScript } from "@/lib/consent";

/**
 * Script síncrono no início do body: Consent Mode v2 com defaults negados.
 * Evita next/script beforeInteractive (regra ESLint) e mantém execução antecipada.
 */
export function ConsentDefaultsScript() {
  return (
    <script
      id="nobre-consent-defaults"
      dangerouslySetInnerHTML={{ __html: buildConsentDefaultsInlineScript() }}
    />
  );
}
