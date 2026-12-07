"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { observeSpaNavigation, trackEvent } from "@/lib/analytics";

/**
 * Empurra `nobre_page_view` apenas em navegações SPA após a primeira rota.
 * A visualização inicial fica a cargo da Google tag no GTM.
 *
 * A sessão de observação vive em `observeSpaNavigation` (módulo), não em useRef,
 * para sobreviver a remounts sem perder a próxima navegação real.
 */
export function SpaPageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const payload = observeSpaNavigation(
      pathname,
      typeof document !== "undefined" ? document.title : pathname,
    );
    if (!payload) return;
    trackEvent("nobre_page_view", payload);
  }, [pathname]);

  return null;
}
