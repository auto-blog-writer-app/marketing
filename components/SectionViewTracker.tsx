"use client";

import { useEffect, useRef } from "react";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";

/** Reports once when its parent section first scrolls into view. Renders nothing visible. */
export function SectionViewTracker({ section }: { section: string }) {
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const target = marker.current?.parentElement;
    if (!target) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          trackMarketingEvent("marketing_section_viewed", { section, position: section });
        }
      },
      { rootMargin: "-100px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [section]);

  return <span ref={marker} hidden />;
}
