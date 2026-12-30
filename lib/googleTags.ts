"use client";

import { hasTrackingConsent } from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;
type TaggedWindow = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const tagIds = [ga4Id, googleAdsId].filter((id): id is string => Boolean(id));
const loaderId = googleAdsId || ga4Id;
const linker = { domains: ["autoblogwriter.app", "app.autoblogwriter.app"] };

let started = false;
let livePush: unknown[]["push"] | undefined;

function consentFields(value: "granted" | "denied") {
  return {
    ad_storage: value,
    analytics_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  };
}

function setDisabled(disabled: boolean): void {
  tagIds.forEach((id) => {
    (window as unknown as TaggedWindow)[`ga-disable-${id}`] = disabled;
  });
}

/** Call only after acceptance. The Google script is requested here and nowhere else. */
export function startGoogleTags(): void {
  const page = window as unknown as TaggedWindow;
  const { gtag, dataLayer } = page;
  if (!gtag || !dataLayer || !hasTrackingConsent()) {
    return;
  }

  setDisabled(false);
  if (livePush) {
    dataLayer.push = livePush;
    livePush = undefined;
  }
  gtag("consent", "update", consentFields("granted"));
  if (!loaderId) {
    return;
  }
  if (started) {
    if (ga4Id) {
      gtag("event", "page_view", { send_to: ga4Id });
    }
    return;
  }

  started = true;
  gtag("js", new Date());
  gtag("set", "linker", linker);
  if (ga4Id) {
    gtag("config", ga4Id, { linker });
  }
  if (googleAdsId) {
    gtag("config", googleAdsId, { allow_enhanced_conversions: true, linker });
  }
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(loaderId)}`;
  document.head.appendChild(script);
}

/** Denies consent, then shuts the queue so an already loaded tag receives nothing more. */
export function stopGoogleTags(): void {
  const page = window as unknown as TaggedWindow;
  setDisabled(true);
  page.gtag?.("consent", "update", consentFields("denied"));
  if (started && page.dataLayer && !livePush) {
    livePush = page.dataLayer.push;
    page.dataLayer.push = () => page.dataLayer?.length ?? 0;
  }
}

export function googleTagsWereLoaded(): boolean {
  return started;
}
