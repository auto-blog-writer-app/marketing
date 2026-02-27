"use client";

import { initPostHog, posthog } from "@/lib/posthog";

export type MarketingEventName =
  | "marketing_page_viewed"
  | "marketing_nav_clicked"
  | "marketing_cta_clicked"
  | "marketing_section_viewed"
  | "marketing_how_it_works_step_clicked"
  | "marketing_pricing_plan_selected"
  | "marketing_billing_toggle_changed"
  | "marketing_faq_opened"
  | "marketing_contact_form_submitted"
  | "marketing_docs_clicked";

export type MarketingEventProperties = {
  page_path?: string;
  page_url?: string;
  section?: string;
  cta_label?: string;
  cta_destination?: string;
  plan_name?: string;
  position?: string;
  source?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  billing_period?: string;
  step_id?: string;
  topic?: string;
  [key: string]: string | number | boolean | null | undefined;
};

const SENSITIVE_KEYS = ["password", "token", "secret", "credit", "ssn", "api_key"];

function isSensitiveKey(key: string): boolean {
  const lower = key.toLowerCase();
  return SENSITIVE_KEYS.some((sensitive) => lower.includes(sensitive));
}

function inferSource(utmSource?: string): string {
  if (utmSource && utmSource.trim().length > 0) {
    return utmSource;
  }

  if (typeof document !== "undefined" && document.referrer) {
    return "referral";
  }

  return "direct";
}

function getUrlContext() {
  if (typeof window === "undefined") {
    return {
      page_path: undefined,
      page_url: undefined,
      utm_source: undefined,
      utm_medium: undefined,
      utm_campaign: undefined,
      source: "direct",
    };
  }

  const current = new URL(window.location.href);
  const utmSource = current.searchParams.get("utm_source") ?? undefined;
  const utmMedium = current.searchParams.get("utm_medium") ?? undefined;
  const utmCampaign = current.searchParams.get("utm_campaign") ?? undefined;

  return {
    page_path: `${current.pathname}${current.search}`,
    page_url: current.toString(),
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    source: inferSource(utmSource),
  };
}

function sanitizeProperties(
  properties: MarketingEventProperties,
): Record<string, string | number | boolean | null> {
  const entries = Object.entries(properties)
    .filter(([key, value]) => !isSensitiveKey(key) && value !== undefined)
    .map(([key, value]) => [key, value === undefined ? null : value]);

  return Object.fromEntries(entries) as Record<string, string | number | boolean | null>;
}

export function trackMarketingEvent(
  event: MarketingEventName,
  properties: MarketingEventProperties = {},
): void {
  initPostHog();
  const context = getUrlContext();
  const payload = sanitizeProperties({ ...context, ...properties });

  if (!posthog.__loaded) {
    return;
  }

  posthog.capture(event, payload);
}
