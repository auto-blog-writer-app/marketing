import { CloseBand } from "@/components/CTA";
import { connectionRows } from "@/components/Connections";
import { PageHero } from "@/components/PageHero";
import { PlatformMark } from "@/components/PlatformMark";
import { WebsiteScreen } from "@/components/ProductStudio";
import { Heading, Section } from "@/components/Section";
import { SignupLink, TrackedLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import { copy, releaseCopy } from "@/lib/copy";

const otherWays = [
  { title: releaseCopy("next.self.copyTitle"), body: releaseCopy("next.self.copyBody") },
  { title: releaseCopy("next.self.shareTitle"), body: releaseCopy("next.self.shareBody") },
  { title: releaseCopy("next.self.noneTitle"), body: releaseCopy("next.self.noneBody") },
];

/** Help with connecting, then what an owner does with a post when there is no connection. */
function ReleasedGuide() {
  const title = releaseCopy("next.connect.h2");
  if (!title) {
    return null;
  }
  return (
    <>
      <Section>
        <Heading level={2}>{title}</Heading>
        <p className="type-lead prose-cap mt-4">{releaseCopy("next.connect.body")}</p>
      </Section>
      <Section>
        <Heading level={2}>{releaseCopy("next.self.h2")}</Heading>
        <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-8">
          {otherWays.map((way) => (
            <li key={way.title} className="border-t border-border pt-6">
              <Heading level={3}>{way.title}</Heading>
              <p className="type-body mt-2.5 text-text-secondary">{way.body}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

export function IntegrationsPage() {
  return (
    <>
      <PageHero
        title={copy("sites.intro.h1")}
        lead={copy("sites.intro.lead")}
        visual={<WebsiteScreen className="lg:mt-3" />}
      />

      <Section>
        <Heading level={2}>
          {copy("sites.list.h2")}
        </Heading>
        <dl className="mt-10 border-b border-border lg:mt-14">
          {connectionRows.map((row) => (
            <div
              key={row.id}
              id={row.id}
              className="grid gap-x-16 gap-y-3 border-t border-border py-7 lg:grid-cols-[4fr_8fr] lg:py-9"
            >
              <dt className="type-h3 flex items-center gap-3.5 self-start">
                {row.id === "wordpress" || row.id === "shopify" ? (
                  <PlatformMark platform={row.id} className="size-8" />
                ) : null}
                {row.label}
              </dt>
              <dd className="type-body prose-cap text-text-secondary lg:text-[1.0625rem]">
                <p>{row.body}</p>
                {row.id === "custom" ? (
                  <TrackedLink href="/overview" section="website_list" className="text-link mt-1">
                    {copy("nav.drawer.developers")}
                  </TrackedLink>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <ReleasedGuide />

      <CloseBand title={copy("sites.help.h2")}>
        <p className="type-lead mt-5 max-w-[46ch]">{copy("sites.help.body")}</p>
        <div className="mt-7 flex w-full flex-col items-center gap-x-6 gap-y-2 sm:w-auto sm:flex-row">
          <Button className="w-full sm:w-auto" asChild>
            <SignupLink plan="starter" section="integrations_cta">
              {copy("nav.bar.trial")}
            </SignupLink>
          </Button>
          <TrackedLink href="/contact" section="integrations_cta" className="text-link">
            {copy("footer.links.contact")}
          </TrackedLink>
        </div>
        <p className="type-small mt-4 text-balance text-text-tertiary">{copy("shared.action.trialNote")}</p>
      </CloseBand>
    </>
  );
}
