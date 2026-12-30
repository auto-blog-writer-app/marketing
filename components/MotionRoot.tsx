"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const REDUCED = "(prefers-reduced-motion: reduce)";

/** Below-the-fold sections rise into place. Nothing on the first screen is ever hidden. */
function startReveals(): () => void {
  if (window.matchMedia(REDUCED).matches) {
    return () => {};
  }
  const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]")).filter(
    (element) => !element.dataset.rv && element.getBoundingClientRect().top > window.innerHeight * 0.92,
  );
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          (entry.target as HTMLElement).dataset.rv = "in";
        }
      });
    },
    // The tall top margin also reveals anything a fast scroll or jump link passed.
    { rootMargin: "100000px 0px -8% 0px" },
  );
  waiting.forEach((element) => {
    element.dataset.rv = "wait";
    observer.observe(element);
  });
  return () => {
    observer.disconnect();
    waiting.forEach((element) => {
      element.dataset.rv = "in";
    });
  };
}

function trackHeader(): () => void {
  const update = () => {
    document
      .querySelector(".site-header")
      ?.toggleAttribute("data-scrolled", window.scrollY > 12);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  return () => window.removeEventListener("scroll", update);
}

/** One small script drives all scroll motion. It renders nothing. */
export function MotionRoot() {
  const pathname = usePathname();

  useEffect(() => {
    const stops = [startReveals(), trackHeader()];
    return () => stops.forEach((stop) => stop());
  }, [pathname]);

  return null;
}
