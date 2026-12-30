"use client";

import type { PostHog } from "posthog-js";

import { hasTrackingConsent } from "@/lib/consent";

const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com";
const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;

let client: PostHog | undefined;
let pending: Promise<PostHog | null> | undefined;

async function load(): Promise<PostHog | null> {
  const { default: posthog } = await import("posthog-js");
  // The choice can change while the script is on its way.
  if (!POSTHOG_KEY || !hasTrackingConsent()) {
    return null;
  }

  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    person_profiles: "identified_only",
    autocapture: false,
    capture_performance: false,
    capture_pageview: false,
    capture_pageleave: true,
    disable_session_recording: true,
    disable_surveys: true,
    // Last gate for anything the library sends by itself, such as page-leave events.
    before_send: (event) => (hasTrackingConsent() ? event : null),
    loaded: (instance) => {
      if (process.env.NODE_ENV === "development") {
        instance.debug();
      }
    },
  });
  client = posthog;
  return posthog;
}

/** Resolves to null unless tracking is accepted and PostHog is configured. */
export async function getPostHog(): Promise<PostHog | null> {
  if (typeof window === "undefined" || !POSTHOG_KEY || !hasTrackingConsent()) {
    return null;
  }
  if (client) {
    return client;
  }

  pending ??= load()
    .catch(() => null)
    .finally(() => {
      pending = undefined;
    });
  const loaded = await pending;
  return hasTrackingConsent() ? loaded : null;
}

export function resumePostHog(): void {
  client?.set_config({ disable_persistence: false });
  client?.opt_in_capturing({ captureEventName: false });
}

export function stopPostHog(): void {
  client?.opt_out_capturing();
  client?.set_config({ disable_persistence: true });
}
