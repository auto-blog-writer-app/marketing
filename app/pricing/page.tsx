import { CTA } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { PlanComparison } from "@/components/PlanComparison";
import { Pricing } from "@/components/Pricing";
import { Heading, Section } from "@/components/Section";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { billingFaqs } from "@/lib/faq-data";
import { monthlyRate, plans } from "@/lib/marketing-plans";
import { pricingCards, pricingText } from "@/lib/pricing-content";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { pricingSchema } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.pricingTitle"),
  description: copy("meta.routes.pricingDescription", {
    monthly: monthlyRate(plans.starter, "monthly"),
  }),
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <PageShell>
      <JsonLd data={pricingSchema} />
      <PageHero
        title={copy("pricing.intro.h1")}
        lead={copy("pricing.intro.lead")}
        align="center"
        className="pt-5 lg:pt-18"
        titleClassName="max-lg:text-[2.375rem] lg:max-w-[14ch]"
      >
        <div id="pricing" className="w-full">
          <SectionViewTracker section="pricing" />
          <p className="type-small mt-2 mb-3 text-balance text-text-tertiary lg:mt-4 lg:mb-9">
            {copy("shared.action.trialNote")}
          </p>
          <Pricing cards={pricingCards} text={pricingText} />
        </div>
      </PageHero>

      <Section>
        <Heading level={2}>
          {copy("pricing.details.h2")}
        </Heading>
        <p className="type-lead prose-cap mt-4">{copy("pricing.details.common")}</p>
        <PlanComparison />
        <div className="mt-10 flex flex-col gap-x-12 gap-y-5 lg:flex-row lg:items-center lg:justify-between">
          <p className="type-body prose-cap text-text-secondary">{copy("pricing.fit.body")}</p>
          <div className="flex flex-wrap gap-3 lg:shrink-0">
            <TrackedLink href="/integrations" section="pricing_fit" className="btn-outline">
              {copy("shared.action.fit")}
            </TrackedLink>
            <TrackedLink href="/contact" section="pricing_fit" className="btn-outline">
              {copy("footer.links.contact")}
            </TrackedLink>
          </div>
        </div>
      </Section>

      <Section wrapClassName="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Heading level={2}>
            {copy("pricing.questions.h2")}
          </Heading>
        </div>
        <div>
          <FAQ items={billingFaqs} section="pricing_faq" />
          <div className="mt-5 flex gap-6">
            <TrackedLink href="/terms" section="pricing_faq" className="text-link">
              {copy("footer.links.terms")}
            </TrackedLink>
            <TrackedLink href="/contact" section="pricing_faq" className="text-link">
              {copy("footer.links.contact")}
            </TrackedLink>
          </div>
        </div>
      </Section>

      <CTA title={copy("pricing.close.h2")} section="final_cta" />
    </PageShell>
  );
}
