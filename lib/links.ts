const DEFAULT_APP_URL = "https://app.autoblogwriter.app";
export const DOCS_URL = "https://docs.autoblogwriter.app/";
export const SUPPORT_EMAIL = "support@autoblogwriter.app";
export const OPERATOR_URL = "https://baylinedigital.com/";

const ATTRIBUTION_PARAMS = [
  "gclid",
  "gbraid",
  "wbraid",
  "utm_id",
  "utm_term",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
] as const;

function trimTrailingSlash(url: string): string {
  return url.replace(/\/+$/, "");
}

export function getAppBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL;
  if (!configured) {
    return DEFAULT_APP_URL;
  }
  return trimTrailingSlash(configured);
}

function applyAttributionParams(target: URL): URL {
  if (typeof window === "undefined") {
    return target;
  }

  const currentParams = new URLSearchParams(window.location.search);
  for (const key of ATTRIBUTION_PARAMS) {
    const value = currentParams.get(key);
    if (!value || target.searchParams.has(key)) {
      continue;
    }
    target.searchParams.set(key, value);
  }

  return target;
}

export type SignupPlan = "starter" | "growth" | "scale";

type SignupUrlOptions = {
  /** Copy campaign parameters across. Pass true only after consent. */
  attribution?: boolean;
};

export function getSignupUrl(
  plan?: SignupPlan,
  { attribution = false }: SignupUrlOptions = {},
): string {
  const signupUrl = new URL("/signup", `${getAppBaseUrl()}/`);
  if (plan) {
    signupUrl.searchParams.set("plan", plan);
  }
  return (attribution ? applyAttributionParams(signupUrl) : signupUrl).toString();
}

export function getLoginUrl(): string {
  return new URL("/login", `${getAppBaseUrl()}/`).toString();
}

export function getGoogleAuthUrl(): string {
  return new URL("/api/auth/sign-in/social?provider=google", `${getAppBaseUrl()}/`).toString();
}
