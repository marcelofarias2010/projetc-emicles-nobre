export { trackArtworkView } from "./artwork";
export { gtmContainerId, isGtmConfigured } from "./config";
export {
  buildSpaPageViewPayload,
  observeSpaNavigation,
  resetSpaPageViewSessionForTests,
  sanitizePagePath,
  shouldSkipInitialSpaPageView,
  shouldTrackSpaPageView,
  type SpaPageViewPayload,
} from "./page-view";
export {
  SPA_PAGE_VIEW_STRATEGY,
  type SpaPageViewStrategy,
} from "./page-view-strategy";
export {
  isAnalyticsAllowed,
  isContactUiSuccess,
  pushToDataLayer,
  shouldTrackContactSubmit,
  trackContactFormSubmitSuccess,
  trackEvent,
  type ContactApiResult,
} from "./track";
export type {
  AnalyticsEventMap,
  AnalyticsEventName,
  LinkLocation,
} from "./types";
