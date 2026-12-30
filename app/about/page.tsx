import { CloseBand } from "@/components/CTA";
import { OperatorByline } from "@/components/OperatorByline";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { PhotoSlot } from "@/components/PhotoSlot";
import { CalendarScreen } from "@/components/ProductStudio";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy, copyTemplate } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.aboutTitle"),
  description: copy("meta.routes.aboutDescription"),
  path: "/about",
});

const shares = [
  { who: "AutoBlogWriter", text: copy("about.process.work") },
  { who: copy("visual.mock.you"), text: copy("about.process.owner") },
];

export default function AboutPage() {
  // Stays empty until the owner supplies approved company details.
  const ownerDetails = copyTemplate("about.identity.ownerOnly");

  return (
    <PageShell>
      <PageHero
        title={copy("about.intro.h1")}
        lead={copy("about.intro.lead")}
        visual={
          <PhotoSlot id="owner" sizes="(min-width: 75rem) 35rem, 92vw" priority>
            <CalendarScreen legend={false} className="absolute top-6 right-0 left-6 rounded-r-none border-r-0 lg:top-10 lg:left-10" />
          </PhotoSlot>
        }
      />

      <Section>
        <Heading level={2}>{copy("about.process.h2")}</Heading>
        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-16">
          {shares.map(({ who, text }) => (
            <div key={who} data-reveal="" className="border-t border-border pt-6">
              <p className="type-h3">{who}</p>
              <p className="type-body mt-3 text-text-secondary lg:text-[1.125rem]">{text}</p>
            </div>
          ))}
        </div>
        <p className="type-body mt-14 text-text-secondary">
          <OperatorByline />
        </p>
        {ownerDetails ? <p className="type-body prose-cap mt-4">{ownerDetails}</p> : null}
      </Section>

      <CloseBand title={copy("about.close.h2")}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <TrackedLink href="/use-cases" section="about_close" className="btn-outline">
            {copy("nav.bar.examples")}
          </TrackedLink>
          <TrackedLink href="/contact" section="about_close" className="btn-outline">
            {copy("footer.links.contact")}
          </TrackedLink>
        </div>
      </CloseBand>
    </PageShell>
  );
}
