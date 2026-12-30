import { CodeWindow } from "@/components/CodeWindow";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Heading } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { DOCS_URL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.toolsTitle"),
  description: copy("meta.routes.toolsDescription"),
  path: "/tools",
});

const sample = `{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "…",
  "author": { "@type": "Organization" }
}`;

export default function ToolsPage() {
  return (
    <PageShell>
      <PageHero
        title={copy("tools.index.h1")}
        visual={<CodeWindow label="JSON-LD">{sample}</CodeWindow>}
      >
        <div className="mt-9 border-t border-border pt-6">
          <Heading level={2} className="type-h3">
            <TrackedLink href="/tools/schema-validator" section="tools" className="text-link">
              {copy("dev.routes.validator")}
            </TrackedLink>
          </Heading>
          <p className="type-body mt-1.5 max-w-[52ch] text-text-secondary">{copy("tools.index.body")}</p>
        </div>
        <TrackedLink
          href={DOCS_URL}
          section="tools"
          event="marketing_docs_clicked"
          className="btn-outline mt-6"
        >
          {copy("footer.links.docs")}
        </TrackedLink>
      </PageHero>
    </PageShell>
  );
}
