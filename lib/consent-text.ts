import "server-only";

import type { ConsentText } from "@/components/ConsentBanner";
import type { ConsentSettingsText } from "@/components/ConsentSettings";
import { copy } from "./copy";

export function consentText(): ConsentText {
  return {
    title: copy("consent.banner.title"),
    body: copy("consent.banner.body"),
    privacy: copy("footer.links.privacy"),
    accept: copy("consent.banner.accept"),
    decline: copy("consent.banner.decline"),
    saved: copy("consent.settings.saved"),
  };
}

export function consentSettingsText(): ConsentSettingsText {
  return {
    ...consentText(),
    open: copy("consent.settings.open"),
    close: copy("consent.settings.close"),
    allowed: copy("consent.settings.allowed"),
    denied: copy("consent.settings.denied"),
    unset: copy("consent.settings.unset"),
  };
}
