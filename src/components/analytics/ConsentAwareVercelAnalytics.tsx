"use client";

import { Analytics, type BeforeSend } from "@vercel/analytics/next";
import { useCallback } from "react";
import { useConsent } from "@/components/consent/ConsentProvider";
import { isAnalyticsAllowed } from "@/lib/analytics";

/**
 * Carrega o Vercel Analytics somente com consentimento analítico.
 *
 * - Sem autorização: não monta o componente (script não é injetado).
 * - Com autorização: monta e registra `beforeSend` que consulta a store ao vivo.
 * - Na revogação: o componente desmonta; o `beforeSend` já registrado continua
 *   bloqueando envios se o script permanecer na página (limitação do SDK).
 */
export function ConsentAwareVercelAnalytics() {
  const { preferences } = useConsent();

  const beforeSend = useCallback<BeforeSend>((event) => {
    if (!isAnalyticsAllowed()) return null;
    return event;
  }, []);

  if (preferences?.analytics !== true) {
    return null;
  }

  return <Analytics beforeSend={beforeSend} />;
}
