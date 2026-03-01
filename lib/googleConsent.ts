"use client";

type ConsentState = "granted" | "denied";

export const GOOGLE_CONSENT_STORAGE_KEY = "abw_google_consent_v1";

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

function getConsentUpdatePayload(state: ConsentState) {
  return {
    ad_storage: state,
    ad_user_data: state,
    ad_personalization: state,
    analytics_storage: state,
  };
}

export function getStoredGoogleConsent(): ConsentState | null {
  if (typeof window === "undefined") return null;
  const saved = window.localStorage.getItem(GOOGLE_CONSENT_STORAGE_KEY);
  return saved === "granted" || saved === "denied" ? saved : null;
}

export function setGoogleConsent(state: ConsentState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(GOOGLE_CONSENT_STORAGE_KEY, state);
  window.gtag?.("consent", "update", getConsentUpdatePayload(state));
}

export function applyStoredGoogleConsent(): void {
  const saved = getStoredGoogleConsent();
  if (!saved) return;
  window.gtag?.("consent", "update", getConsentUpdatePayload(saved));
}
