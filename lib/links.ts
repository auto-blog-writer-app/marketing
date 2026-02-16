const DEFAULT_APP_URL = "https://app.autoblogwriter.app";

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

export function getSignupUrl(plan?: string): string {
  const signupUrl = new URL("/signup", `${getAppBaseUrl()}/`);
  if (plan) {
    signupUrl.searchParams.set("plan", plan);
  }
  return signupUrl.toString();
}

export function getLoginUrl(): string {
  return new URL("/login", `${getAppBaseUrl()}/`).toString();
}
