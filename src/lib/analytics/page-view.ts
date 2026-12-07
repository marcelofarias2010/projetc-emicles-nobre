/**
 * Remove query string e hash de um caminho (evita parâmetros potencialmente pessoais).
 */
export function sanitizePagePath(path: string): string {
  const withoutHash = path.split("#")[0] ?? path;
  const withoutQuery = withoutHash.split("?")[0] ?? withoutHash;
  return withoutQuery || "/";
}

/**
 * A visualização inicial é contabilizada pela Google tag do GTM.
 * O primeiro pathname observado pelo tracker SPA deve ser ignorado.
 */
export function shouldSkipInitialSpaPageView(isFirstObservation: boolean): boolean {
  return isFirstObservation;
}

/**
 * Decide se uma mudança de pathname deve gerar `nobre_page_view`.
 */
export function shouldTrackSpaPageView(
  previousPath: string | null,
  nextPath: string,
): boolean {
  const sanitized = sanitizePagePath(nextPath);
  if (!sanitized) return false;
  if (previousPath === null) return false;
  return previousPath !== sanitized;
}

export type SpaPageViewPayload = {
  page_path: string;
  page_title: string;
};

/**
 * Monta o payload de page_view SPA sem query/hash.
 */
export function buildSpaPageViewPayload(
  pathname: string,
  pageTitle: string,
): SpaPageViewPayload {
  return {
    page_path: sanitizePagePath(pathname),
    page_title: pageTitle.trim() || sanitizePagePath(pathname),
  };
}

/**
 * Sessão SPA da carga atual da página.
 *
 * Necessária e segura porque:
 * - `useRef` zera em remount (Strict Mode, HMR, instabilidade do provider).
 * - Remount com a rota já em `/galeria` faria o tracker tratar essa rota como
 *   “inicial” e silenciar o `nobre_page_view`.
 * - Em reload completo o módulo reinicia → a 1ª observação volta a ser ignorada
 *   (page_view inicial permanece a cargo da Google tag no GTM).
 */
type SpaPageViewSession = {
  hasSkippedInitial: boolean;
  lastPath: string | null;
};

let spaPageViewSession: SpaPageViewSession = {
  hasSkippedInitial: false,
  lastPath: null,
};

/**
 * Reinicia a sessão SPA (somente testes).
 */
export function resetSpaPageViewSessionForTests(): void {
  spaPageViewSession = {
    hasSkippedInitial: false,
    lastPath: null,
  };
}

/**
 * Observa uma navegação SPA e devolve payload apenas quando deve disparar evento.
 * Retorna null na inicialização e quando a rota não mudou.
 */
export function observeSpaNavigation(
  pathname: string,
  pageTitle: string,
): SpaPageViewPayload | null {
  const currentPath = sanitizePagePath(pathname);

  if (!spaPageViewSession.hasSkippedInitial) {
    spaPageViewSession.hasSkippedInitial = true;
    spaPageViewSession.lastPath = currentPath;
    return null;
  }

  if (!shouldTrackSpaPageView(spaPageViewSession.lastPath, currentPath)) {
    return null;
  }

  spaPageViewSession.lastPath = currentPath;
  return buildSpaPageViewPayload(currentPath, pageTitle);
}
