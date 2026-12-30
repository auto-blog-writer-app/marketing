import Link from "next/link";

import { ConsentSettings } from "@/components/ConsentSettings";
import { WordMark } from "@/components/Navbar";
import { OperatorByline } from "@/components/OperatorByline";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { consentSettingsText } from "@/lib/consent-text";
import { developerLinks, helpLinks, primaryLinks, type SiteLink } from "@/lib/site-links";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center text-text-secondary transition-colors duration-150 hover:text-foreground";

function LinkGroup({
  title,
  links,
  className,
}: {
  title: string;
  links: SiteLink[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="font-medium">{title}</h2>
      <ul className="mt-2">
        {links.map((link) => (
          <li key={link.href}>
            <TrackedLink href={link.href} section="footer" position="footer_link" className={linkClass}>
              {link.label}
            </TrackedLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const productLinks = primaryLinks().filter((link) => link.href !== "/faq");

  return (
    <footer className="type-small border-t border-border">
      <div className="wrap pt-14 pb-8 lg:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-5">
            <Link
              href="/"
              aria-label={copy("nav.bar.home")}
              className="type-wordmark mb-2 inline-flex min-h-11 items-center gap-2.5"
            >
              <WordMark />
            </Link>
            <p className="max-w-xs text-text-secondary">{copy("footer.links.line")}</p>
            <p className="mt-4 max-w-xs text-text-secondary">
              <OperatorByline />
            </p>
          </div>
          <LinkGroup
            title={copy("footer.links.product")}
            links={productLinks}
            className="lg:col-span-3"
          />
          <LinkGroup
            title={copy("footer.links.help")}
            links={helpLinks()}
            className="lg:col-span-2"
          />
          <LinkGroup
            title={copy("footer.links.technical")}
            links={developerLinks()}
            className="col-span-2"
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 border-t border-border pt-4 text-text-secondary">
          <p className="mr-auto py-2">
            {copy("footer.links.copyright", { year: new Date().getFullYear() })}
          </p>
          <Link href="/privacy" className={linkClass}>
            {copy("footer.links.privacy")}
          </Link>
          <Link href="/terms" className={linkClass}>
            {copy("footer.links.terms")}
          </Link>
          <ConsentSettings text={consentSettingsText()} />
        </div>
      </div>
    </footer>
  );
}
