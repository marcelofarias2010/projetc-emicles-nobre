/**
 * Estratégia única de page_view para o App Router.
 *
 * Implementação no código:
 * - Visualização inicial: Google tag GA4 no GTM (`All Pages` / carregamento do contêiner).
 * - Navegações SPA: evento `nobre_page_view` via `SpaPageViewTracker` (dataLayer).
 *
 * Configuração externa obrigatória (GTM/GA4):
 * 1. Manter a tag "Google tag - GA4 - Nobre Arts" (G-6VHV014R3S) para o page_view inicial.
 * 2. No GA4 Enhanced Measurement: desativar "Page changes based on browser history events".
 * 3. No GTM: trigger Custom Event `nobre_page_view` → tag GA4 Event `page_view`
 *    (ou evento `page_view` com page_path / page_title dos dataLayer variables).
 * 4. Não adicionar trigger History Change paralelo.
 *
 * Evitar: All Pages + History Change + `nobre_page_view` contabilizando a mesma rota.
 */
export const SPA_PAGE_VIEW_STRATEGY = "initial-gtm-plus-custom-datalayer" as const;

export type SpaPageViewStrategy = typeof SPA_PAGE_VIEW_STRATEGY;
