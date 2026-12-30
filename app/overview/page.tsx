import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";

import { CloseBand } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { SDKShowcase } from "@/components/SDKShowcase";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { DOCS_URL } from "@/lib/links";
import { plans } from "@/lib/marketing-plans";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.devTitle"),
  description: copy("meta.routes.devDescription"),
  path: "/overview",
});

const routes = [
  {
    href: "/architecture",
    label: copy("dev.routes.architecture"),
    body: copy("dev.routes.archBody"),
  },
  {
    href: "/agentic-workflows",
    label: copy("dev.routes.workflow"),
    body: copy("dev.routes.workflowBody"),
  },
  {
    href: "/tools/schema-validator",
    label: copy("dev.routes.validator"),
    body: copy("dev.routes.validatorBody"),
  },
  { href: DOCS_URL, label: copy("footer.links.docs"), body: copy("dev.routes.docsBody") },
  { href: "/tools", label: copy("footer.links.tools"), body: copy("dev.routes.toolsBody") },
  { href: "/changelog", label: copy("footer.links.changes"), body: copy("dev.routes.changesBody") },
];

export default function DevelopersPage() {
  return (
    <PageShell>
      <PageHero
        title={copy("dev.intro.h1")}
        lead={copy("dev.intro.lead")}
        visual={<SDKShowcase />}
      >
        <div className="mt-7 flex flex-wrap gap-3">
          <TrackedLink
            href={DOCS_URL}
            section="for_developers"
            event="marketing_docs_clicked"
            className="btn-outline"
          >
            {copy("footer.links.docs")}
          </TrackedLink>
          <TrackedLink href="/integrations" section="for_developers" className="btn-outline">
            {copy("nav.bar.sites")}
          </TrackedLink>
        </div>
      </PageHero>

      <Section>
        <Heading level={2}>
          {copy("dev.routes.h2")}
        </Heading>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {routes.map(({ href, label, body }, index) => (
            <li key={href} data-reveal="" className="flex" style={{ "--i": index % 3 } as CSSProperties}>
              <TrackedLink
                href={href}
                section="developer_routes"
                eventProperties={{ cta_label: label }}
                className="panel hover-line group flex w-full flex-col p-6 lg:min-h-48 lg:p-7"
              >
                <span className="type-h3 flex items-center justify-between gap-4">
                  {label}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.75} className="size-5 shrink-0 text-text-tertiary transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </span>
                <span className="type-body mt-3 block text-text-secondary">{body}</span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </Section>

      <CloseBand>
        <p className="type-h2 text-[1.75rem] lg:text-[2.75rem]">
          {copy("dev.close.keys", {
            starterKeys: plans.starter.apiKeys,
            growthKeys: plans.growth.apiKeys,
            scaleKeys: plans.scale.apiKeys,
          }).replace(/ (\d)/g, "\u00a0$1")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TrackedLink href="/pricing" section="developer_close" className="btn-outline">
            {copy("shared.action.compare")}
          </TrackedLink>
          <TrackedLink href="/contact" section="developer_close" className="btn-outline">
            {copy("footer.links.contact")}
          </TrackedLink>
        </div>
      </CloseBand>
    </PageShell>
  );
}
