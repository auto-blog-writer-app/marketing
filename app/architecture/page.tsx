import { ArchitectureFlows } from "@/components/ArchitectureFlows";
import { FlowDiagram } from "@/components/FlowDiagram";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { DOCS_URL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.architectureTitle"),
  description: copy("meta.routes.architectureDescription"),
  path: "/architecture",
});

export default function ArchitecturePage() {
  return (
    <PageShell>
      <PageHero
        title={copy("architecture.intro.h1")}
        lead={copy("architecture.intro.lead")}
        visual={<FlowDiagram />}
      >
        <TrackedLink
          href={DOCS_URL}
          section="architecture"
          event="marketing_docs_clicked"
          className="btn-outline mt-7"
        >
          {copy("footer.links.docs")}
        </TrackedLink>
      </PageHero>
      <Section>
        <ArchitectureFlows />
      </Section>
    </PageShell>
  );
}
