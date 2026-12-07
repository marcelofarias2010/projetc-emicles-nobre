"use client";

import type { ReactNode } from "react";
import { ConsentAwareVercelAnalytics } from "@/components/analytics/ConsentAwareVercelAnalytics";
import { SpaPageViewTracker } from "@/components/analytics/SpaPageViewTracker";
import { ConsentProvider } from "./ConsentProvider";
import { CookieBanner } from "./CookieBanner";
import { GoogleTagManager } from "./GoogleTagManager";

type Props = {
  children: ReactNode;
};

/**
 * Envolve a aplicação com consentimento, GTM/Vercel condicionais, SPA page views e banner.
 */
export function ConsentRoot({ children }: Props) {
  return (
    <ConsentProvider>
      <GoogleTagManager />
      <ConsentAwareVercelAnalytics />
      <SpaPageViewTracker />
      {children}
      <CookieBanner />
    </ConsentProvider>
  );
}
