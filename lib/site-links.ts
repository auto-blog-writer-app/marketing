import "server-only";

import { copy } from "./copy";
import { DOCS_URL } from "./links";

export type SiteLink = { href: string; label: string };

/** Header order. The footer, drawer and llms.txt reuse the same labels. */
export function primaryLinks(): SiteLink[] {
  return [
    { href: "/#how-it-works", label: copy("nav.bar.steps") },
    { href: "/use-cases", label: copy("nav.bar.examples") },
    { href: "/integrations", label: copy("nav.bar.sites") },
    { href: "/pricing", label: copy("nav.bar.pricing") },
    { href: "/faq", label: copy("nav.bar.faq") },
  ];
}

export function helpLinks(): SiteLink[] {
  return [
    { href: "/faq", label: copy("nav.bar.faq") },
    { href: "/contact", label: copy("footer.links.contact") },
    { href: "/about", label: copy("footer.links.about") },
    { href: "/blog", label: copy("footer.links.blog") },
  ];
}

export function developerLinks(): SiteLink[] {
  return [
    { href: "/overview", label: copy("nav.drawer.developers") },
    { href: DOCS_URL, label: copy("footer.links.docs") },
    { href: "/tools", label: copy("footer.links.tools") },
    { href: "/changelog", label: copy("footer.links.changes") },
  ];
}
