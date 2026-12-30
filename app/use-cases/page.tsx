import { CloseBand } from "@/components/CTA";
import { PhotoSlot } from "@/components/PhotoSlot";
import { CalendarScreen, ChecksScreen, TopicsScreen, WebsiteScreen } from "@/components/ProductStudio";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { exampleIds, PostExample } from "@/components/PostExample";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.examplesTitle"),
  description: copy("meta.routes.examplesDescription"),
  path: "/use-cases",
});

/** Shown until the photograph for a business exists: one screen from each step. */
const place = "absolute top-6 right-0 left-6 rounded-r-none border-r-0 lg:top-12 lg:left-12";
const screens = {
  plumbing: <TopicsScreen className={place} />,
  planning: <ChecksScreen id="planning" className={place} />,
  dental: <CalendarScreen className={place} />,
  legal: <WebsiteScreen className={place} />,
};

export default function ExamplesPage() {
  return (
    <PageShell>
      <PageHero
        title={copy("examples.intro.h1")}
        lead={copy("examples.intro.lead")}
        titleClassName="lg:max-w-[14ch]"
      >
        <nav aria-label={copy("examples.intro.jump")} className="mt-6">
          <ul className="flex flex-wrap gap-3">
            {exampleIds.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className="btn-outline">
                  {copy(`examples.${id}.label`)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="type-small prose-cap mt-7 text-text-secondary">{copy("shared.action.regulated")}</p>
      </PageHero>

      {exampleIds.map((id, index) => (
        <Section
          key={id}
          id={id}
          className={index ? "lg:pt-24" : "lg:pt-20"}
          wrapClassName="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-16"
        >
          <div className={cn("min-w-0", index % 2 && "lg:order-last")}>
            <PhotoSlot id={id} sizes="(min-width: 75rem) 35rem, 92vw" priority={index === 0}>
              {screens[id]}
            </PhotoSlot>
          </div>
          <div data-reveal="" className="min-w-0">
            <Heading level={2} className="lg:text-[2.75rem]">
              {copy(`examples.${id}.label`)}
            </Heading>
            <p className="type-body mt-3 mb-7 text-text-secondary">{copy(`examples.${id}.context`)}</p>
            <PostExample id={id} />
            {id === "plumbing" ? null : (
              <p className="type-small mt-6 border-t border-border pt-5 text-text-tertiary">
                {copy("shared.action.regulated")}
              </p>
            )}
          </div>
        </Section>
      ))}

      <CloseBand title={copy("examples.close.h2")}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TrackedLink href="/integrations" section="examples_close" className="btn-outline">
            {copy("shared.action.fit")}
          </TrackedLink>
          <TrackedLink href="/pricing" section="examples_close" className="btn-outline">
            {copy("shared.action.compare")}
          </TrackedLink>
        </div>
      </CloseBand>
    </PageShell>
  );
}
