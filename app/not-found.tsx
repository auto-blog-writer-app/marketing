import Link from "next/link";

import { PageShell } from "@/components/PageShell";
import { Heading } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";

// No path, so this page never claims a canonical address. Next adds noindex.
export const metadata = buildPageMetadata({
  title: copy("meta.routes.missingTitle"),
  description: copy("meta.routes.missingDescription"),
});

export default function NotFound() {
  return (
    <PageShell>
      <section className="page-hero">
        <div className="wrap flex min-h-[60vh] flex-col items-center justify-start pt-16 pb-24 text-center lg:pt-24">
          <p className="type-code text-text-tertiary">404</p>
          <Heading level={1} className="mt-5 lg:text-[5.75rem]">
            {copy("missing.recovery.h1")}
          </Heading>
          <p className="type-lead mt-6">{copy("missing.recovery.body")}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild>
              <Link href="/">{copy("missing.recovery.home")}</Link>
            </Button>
            <Link href="/contact" className="btn-outline min-h-12">
              {copy("footer.links.contact")}
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
