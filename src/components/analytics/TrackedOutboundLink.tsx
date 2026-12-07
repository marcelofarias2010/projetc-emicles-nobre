"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEvent, type LinkLocation } from "@/lib/analytics";

type TrackedEvent = "whatsapp_click" | "instagram_click";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick"> & {
  children: ReactNode;
  eventName: TrackedEvent;
  linkLocation: LinkLocation;
};

/**
 * Link externo com disparo tipado no dataLayer (sem dados pessoais).
 */
export function TrackedOutboundLink({
  children,
  eventName,
  linkLocation,
  ...anchorProps
}: Props) {
  return (
    <a
      {...anchorProps}
      onClick={() => {
        if (eventName === "whatsapp_click") {
          trackEvent("whatsapp_click", { link_location: linkLocation });
          return;
        }
        trackEvent("instagram_click", { link_location: linkLocation });
      }}
    >
      {children}
    </a>
  );
}
