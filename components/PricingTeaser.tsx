import { Heading, Section } from "@/components/Section";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { monthlyRate, plans } from "@/lib/marketing-plans";

export function PricingTeaser() {
  const { posts, images } = plans.starter;

  return (
    <Section id="pricing">
      <SectionViewTracker section="pricing_teaser" />
      <div data-reveal="" className="panel grid gap-8 p-6 py-9 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16 lg:p-14">
        <Heading level={2} className="max-w-[13ch]">
          {copy("home.price.h2", { monthly: monthlyRate(plans.starter, "monthly") })}
        </Heading>
        <div>
          <p className="type-lead">{copy("home.price.limits", { posts, images })}</p>
          <p className="type-small mt-2 text-text-tertiary">{copy("shared.action.currency")}</p>
          <TrackedLink
            href="/pricing"
            section="pricing_teaser"
            position="pricing_teaser_cta"
            event="marketing_cta_clicked"
            className="btn-outline mt-6"
          >
            {copy("shared.action.compare")}
          </TrackedLink>
        </div>
      </div>
    </Section>
  );
}
