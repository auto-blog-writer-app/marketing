import { allChecks, Tick } from "@/components/ProductStudio";
import { Heading, Section } from "@/components/Section";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { copy, releaseCopy } from "@/lib/copy";

function ReleasedResearch() {
  const title = releaseCopy("next.research.h2");
  if (!title) {
    return null;
  }
  return (
    <div className="mt-12 border-t border-border pt-8">
      <Heading level={3}>{title}</Heading>
      <p className="type-body prose-cap mt-3 text-text-secondary">
        {releaseCopy("next.research.demand")}
      </p>
      <p className="type-body prose-cap mt-3 text-text-secondary">
        {releaseCopy("next.research.visibility")}
      </p>
    </div>
  );
}

/** What the post score looks at. The release replaces the ten labels with one passage. */
export function LandingProof() {
  const releasedDetail = releaseCopy("next.answers.detail");

  return (
    <Section id="features">
      <SectionViewTracker section="landing_proof" />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Heading level={2} className="max-w-[11ch]">
            {copy("home.checks.h2")}
          </Heading>
          <p className="type-lead mt-5 max-w-[44ch] lg:mt-6">{copy("home.checks.body")}</p>
        </div>
        {releasedDetail ? (
          <p className="type-lead border-t border-border pt-6">{releasedDetail}</p>
        ) : (
          <ul data-reveal="" className="grid content-start border-t border-border sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-5 sm:gap-x-8">
            {allChecks.map((check) => (
              <li key={check} className="flex min-h-12 items-center gap-3 lg:min-h-14 border-b border-border">
                <Tick />
                {check}
              </li>
            ))}
          </ul>
        )}
      </div>
      <ReleasedResearch />
    </Section>
  );
}
