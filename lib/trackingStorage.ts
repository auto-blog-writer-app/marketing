"use client";

/** Names written by the tools this site can load: Google tags and PostHog. */
const TRACKING_NAME = /^(_ga($|_)|_gid$|_gat|_gcl_|_gac_|FPAU$|FPLC$|FPID$|ph_|__ph_)/;

export function isTrackingStorageName(name: string): boolean {
  return TRACKING_NAME.test(name);
}

function cookieDomains(hostname: string): string[] {
  const parts = hostname.split(".");
  const domains = [""];
  for (let index = 0; index < parts.length - 1; index += 1) {
    const domain = parts.slice(index).join(".");
    domains.push(domain, `.${domain}`);
  }
  return domains;
}

function clearStorage(getStorage: () => Storage): void {
  try {
    const storage = getStorage();
    Object.keys(storage)
      .filter(isTrackingStorageName)
      .forEach((key) => storage.removeItem(key));
  } catch {
    // Storage is unavailable, so there is nothing to clear.
  }
}

export function clearTrackingStorage(): void {
  document.cookie
    .split(";")
    .map((entry) => entry.split("=")[0].trim())
    .filter(isTrackingStorageName)
    .forEach((name) => {
      cookieDomains(window.location.hostname).forEach((domain) => {
        const scope = domain ? `; domain=${domain}` : "";
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${scope}`;
      });
    });
  clearStorage(() => window.localStorage);
  clearStorage(() => window.sessionStorage);
}
