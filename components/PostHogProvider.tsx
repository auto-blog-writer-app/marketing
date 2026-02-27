"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { initPostHog, posthog } from "@/lib/posthog";

function PostHogTracker({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    let idleId: number | undefined;

    const startPostHog = () => {
      initPostHog();
    };

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(startPostHog, { timeout: 5000 });
    } else {
      timeoutId = setTimeout(startPostHog, 3000);
    }

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    if (!pathname) {
      return;
    }

    let currentUrl = `${window.location.origin}${pathname}`;
    const query = searchParams.toString();
    if (query) {
      currentUrl += `?${query}`;
    }

    if (posthog.__loaded) {
      posthog.capture("$pageview", { $current_url: currentUrl });
    }

    trackMarketingEvent("marketing_page_viewed", {
      page_path: `${pathname}${query ? `?${query}` : ""}`,
      page_url: currentUrl,
    });
  }, [pathname, searchParams]);

  return <>{children}</>;
}

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<>{children}</>}>
      <PostHogTracker>{children}</PostHogTracker>
    </Suspense>
  );
}
