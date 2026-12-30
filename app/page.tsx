import { CTA } from "@/components/CTA";
import { Connections } from "@/components/Connections";
import { FAQ } from "@/components/FAQ";
import { Hero } from "@/components/Hero";
import { HomeExamples } from "@/components/HomeExamples";
import { HowItWorks } from "@/components/HowItWorks";
import { JsonLd } from "@/components/JsonLd";
import { LandingProof } from "@/components/LandingProof";
import { PageShell } from "@/components/PageShell";
import { PricingTeaser } from "@/components/PricingTeaser";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { homeFaqs } from "@/lib/faq-data";
import { buildPageMetadata } from "@/lib/seo-metadata";
import {
  homeApplicationSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: copy("meta.default.title"),
  description: copy("meta.default.description"),
  path: "/",
});

export default function Home() {
  return (
    <PageShell>
      <JsonLd data={[organizationSchema, websiteSchema, homeApplicationSchema]} />
      <Hero />
      <Connections />
      <HowItWorks />
      <LandingProof />
      <HomeExamples />
      <PricingTeaser />
      <Section id="faq" wrapClassName="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading level={2}>
            {copy("home.questions.h2")}
          </Heading>
        </div>
        <div>
          <FAQ items={homeFaqs} section="faq" />
          <TrackedLink href="/faq" section="faq" position="faq_see_all" className="text-link mt-5">
            {copy("shared.action.questions")}
          </TrackedLink>
        </div>
      </Section>
      <CTA title={copy("home.close.h2")} section="final_cta">
        <p className="flex flex-wrap items-center justify-center gap-x-2 text-text-secondary">
          {copy("home.close.custom")}
          <TrackedLink href="/overview" section="final_cta" className="text-link">
            {copy("nav.drawer.developers")}
          </TrackedLink>
        </p>
      </CTA>
    </PageShell>
  );
}
