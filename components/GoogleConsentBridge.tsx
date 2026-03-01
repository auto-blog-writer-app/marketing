"use client";

import { useEffect } from "react";

import { applyStoredGoogleConsent, setGoogleConsent } from "@/lib/googleConsent";

function shouldGrantConsentFromHref(href: string): boolean {
  try {
    const url = new URL(href, window.location.origin);
    const isAppHost = url.hostname === "app.autoblogwriter.app";
    const isSignupPath = url.pathname === "/signup";
    return isAppHost && isSignupPath;
  } catch {
    return false;
  }
}

export function GoogleConsentBridge() {
  useEffect(() => {
    applyStoredGoogleConsent();

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (shouldGrantConsentFromHref(href)) {
        setGoogleConsent("granted");
      }
    };

    document.addEventListener("click", handleDocumentClick, true);
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
    };
  }, []);

  return null;
}
