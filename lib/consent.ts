"use client";

import { useSyncExternalStore } from "react";

import { CONSENT_STORAGE_KEY, type ConsentState } from "@/lib/consent-bootstrap";

export type ConsentChoice = Exclude<ConsentState, "unknown">;

/** Anything other than an exact, known value means there is no choice yet. */
export function parseConsent(value: string | null | undefined): ConsentState {
  return value === "accepted" || value === "declined" ? value : "unknown";
}

function readStoredConsent(): ConsentState {
  try {
    return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return "unknown";
  }
}

const listeners = new Set<() => void>();
let current: ConsentState | undefined;
// True when the browser refused to store the choice, so it lives in memory only.
let memoryOnly = false;

function apply(next: ConsentState): void {
  document.documentElement.dataset.consent = next;
  if (next === current) {
    return;
  }
  current = next;
  listeners.forEach((listener) => listener());
}

export function getConsent(): ConsentState {
  if (typeof window === "undefined") {
    return "unknown";
  }
  current ??= readStoredConsent();
  return current;
}

export function hasTrackingConsent(): boolean {
  return getConsent() === "accepted";
}

export function setConsent(choice: ConsentChoice): void {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    memoryOnly = window.localStorage.getItem(CONSENT_STORAGE_KEY) !== choice;
  } catch {
    memoryOnly = true;
  }
  apply(choice);
}

function syncFromStorage(): void {
  if (!memoryOnly) {
    apply(readStoredConsent());
  }
}

function onStorage(event: StorageEvent): void {
  // A null key means another tab cleared all storage.
  if (event.key === CONSENT_STORAGE_KEY || event.key === null) {
    memoryOnly = false;
    apply(readStoredConsent());
  }
}

function onPageShow(event: PageTransitionEvent): void {
  if (event.persisted) {
    syncFromStorage();
  }
}

export function subscribeToConsent(listener: () => void): () => void {
  if (listeners.size === 0) {
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onPageShow);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    }
  };
}

export function useConsent(): ConsentState {
  return useSyncExternalStore(subscribeToConsent, getConsent, () => "unknown");
}
