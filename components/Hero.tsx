import { ProductStudio } from "@/components/ProductStudio";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { SignupLink, TrackedLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";

/** The part of the headline in the brand green. If the headline changes, it stays plain. */
const phrase = "the customers in your area";

export function Hero() {
  const title = copy("home.hero.h1");
  const split = title.endsWith(phrase) ? title.length - phrase.length : title.length;

  return (
    <section className="page-hero">
      <SectionViewTracker section="hero" />
      <div className="wrap">
        <div className="relative z-10 flex flex-col items-center text-center">
          <h1 className="type-display max-w-[62.5rem]">
            {title.slice(0, split)}
            <span className="text-primary">{title.slice(split)}</span>
          </h1>
          <p className="type-lead mt-5 max-w-[40rem] lg:mt-6">{copy("home.hero.lead")}</p>
          <div className="mt-6 flex w-full justify-center gap-3 lg:mt-8">
            <Button className="flex-1 sm:flex-none" asChild>
              <SignupLink plan="starter" section="hero" position="hero_primary">
                {copy("nav.bar.trial")}
              </SignupLink>
            </Button>
            <Button variant="outline" className="flex-1 sm:flex-none" asChild>
              <TrackedLink href="/#how-it-works" section="hero" position="hero_secondary">
                {copy("nav.bar.steps")}
              </TrackedLink>
            </Button>
          </div>
          <p className="mt-3.5 text-[0.8438rem] leading-5 text-balance text-text-tertiary lg:mt-4.5">
            {copy("shared.action.trialNote")}
          </p>
        </div>
        <div className="mt-9 lg:mt-14">
          <ProductStudio />
        </div>
      </div>
    </section>
  );
}
