"use client";

import { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { useConsent } from "@/lib/consent";
import { googleTagsWereLoaded, startGoogleTags, stopGoogleTags } from "@/lib/googleTags";
import { trackPageView } from "@/lib/marketingAnalytics";
import { resumePostHog, stopPostHog } from "@/lib/posthog";
import { clearTrackingStorage } from "@/lib/trackingStorage";

/**
 * A Google script cannot be unloaded. After consent is withdrawn, internal links
 * do a full page load so the old script is gone, and link decoration is removed.
 */
function leaveStaleTagsBehind(event: MouseEvent): void {
  if (!googleTagsWereLoaded() || !(event.target instanceof Element)) {
    return;
  }
  const link = event.target.closest("a");
  if (!link?.href) {
    return;
  }
  const url = new URL(link.href);
  if (url.searchParams.has("_gl")) {
    url.searchParams.delete("_gl");
    link.href = url.toString();
  }
  const samePage = url.origin === location.origin && url.pathname === location.pathname;
  if (!samePage) {
    event.stopImmediatePropagation();
  }
}

function ConsentedTracking() {
  const pathname = usePathname();
  const query = useSearchParams().toString();
  const consent = useConsent();
  const wasAccepted = useRef(false);
  const lastPage = useRef<string | null>(null);

  useEffect(() => {
    if (consent === "accepted") {
      wasAccepted.current = true;
      resumePostHog();
      startGoogleTags();
      return;
    }

    if (wasAccepted.current) {
      stopPostHog();
      stopGoogleTags();
      wasAccepted.current = false;
      lastPage.current = null;
    }
    if (consent === "declined") {
      clearTrackingStorage();
    }
    window.addEventListener("click", leaveStaleTagsBehind, true);
    return () => window.removeEventListener("click", leaveStaleTagsBehind, true);
  }, [consent]);

  useEffect(() => {
    const page = `${pathname}${query ? `?${query}` : ""}`;
    if (consent !== "accepted" || lastPage.current === page) {
      return;
    }
    lastPage.current = page;
    trackPageView(page);
  }, [consent, pathname, query]);

  return null;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Suspense fallback={null}>
        <ConsentedTracking />
      </Suspense>
    </>
  );
}
