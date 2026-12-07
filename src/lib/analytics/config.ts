/**
 * Identificador do contêiner GTM (Basic Consent Mode).
 * Fonte única: variável de ambiente NEXT_PUBLIC_GTM_ID.
 */
export const gtmContainerId = (process.env.NEXT_PUBLIC_GTM_ID ?? "").trim();

/**
 * Indica se o ID do GTM está configurado e em formato válido.
 */
export function isGtmConfigured(): boolean {
  return /^GTM-[A-Z0-9]+$/i.test(gtmContainerId);
}
