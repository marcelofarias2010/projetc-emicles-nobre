import { trackEvent } from "./track";

/**
 * Dispara `artwork_view` com parâmetros públicos da obra (sem PII).
 */
export function trackArtworkView(artworkName: string, artworkCategory: string): boolean {
  return trackEvent("artwork_view", {
    artwork_name: artworkName,
    artwork_category: artworkCategory,
  });
}
