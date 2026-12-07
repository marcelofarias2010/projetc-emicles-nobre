"use client";

import { useEffect, useRef } from "react";
import { trackArtworkView } from "@/lib/analytics";

type Props = {
  artworkName: string;
  artworkCategory: string;
};

/**
 * Registra visualização efetiva da página de uma obra (uma vez por montagem).
 */
export function ArtworkPageViewTracker({ artworkName, artworkCategory }: Props) {
  const trackedRef = useRef(false);

  useEffect(() => {
    if (trackedRef.current) return;
    trackedRef.current = true;
    trackArtworkView(artworkName, artworkCategory);
  }, [artworkName, artworkCategory]);

  return null;
}
