import Link from "next/link";

import { MobileMenu } from "@/components/MobileMenu";
import { ProductMark } from "@/components/PlatformMark";
import { SignupLink, TrackedLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { getLoginUrl } from "@/lib/links";
import { primaryLinks } from "@/lib/site-links";

/** The lowercase wordmark. The green tile is the mark. */
export function WordMark() {
  return (
    <>
      <ProductMark />
      autoblogwriter
    </>
  );
}

export function Navbar() {
  const links = primaryLinks();
  const login = { href: getLoginUrl(), label: copy("nav.bar.login") };

  return (
    <>
      <header className="site-header sticky top-0 z-40">
        <nav
          aria-label={copy("nav.bar.name")}
          className="wrap flex min-h-17 flex-wrap items-center justify-between gap-x-3"
        >
          <Link
            href="/"
            data-home-link
            aria-label={copy("nav.bar.home")}
            className="type-wordmark inline-flex min-h-11 items-center gap-2.5"
          >
            <WordMark />
          </Link>

          <ul className="hidden items-center gap-1.5 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <TrackedLink
                  href={link.href}
                  section="navbar"
                  position="navbar_link"
                  className="quiet-link type-small inline-flex min-h-11 items-center px-2.5"
                >
                  {link.label}
                </TrackedLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 lg:gap-5">
            <TrackedLink
              href={login.href}
              section="navbar"
              position="navbar_login"
              className="quiet-link type-small hidden min-h-11 min-w-11 items-center justify-center lg:inline-flex"
            >
              {login.label}
            </TrackedLink>
            <Button size="compact" className="px-3.5 text-sm" asChild>
              <SignupLink plan="starter" section="navbar" position="navbar_signup">
                {copy("nav.bar.trial")}
              </SignupLink>
            </Button>
            <MobileMenu
              links={[
                ...links,
                { href: "/contact", label: copy("footer.links.contact") },
                login,
                { href: "/overview", label: copy("nav.drawer.developers") },
              ]}
              text={{
                open: copy("nav.drawer.open"),
                close: copy("nav.drawer.close"),
                name: copy("nav.drawer.name"),
                trial: copy("nav.bar.trial"),
              }}
            />
          </div>
        </nav>
      </header>
      {/* Skip link target. It sits here so that every template has one. */}
      <div id="main-content" tabIndex={-1} className="scroll-mt-20 outline-none" />
    </>
  );
}
