import type { CSSProperties } from "react";

import { CalendarScreen, DraftScreen, TopicsScreen } from "@/components/ProductStudio";
import { Heading, Section } from "@/components/Section";
import { SectionViewTracker } from "@/components/SectionViewTracker";
import { copy } from "@/lib/copy";

const steps = [
  { title: copy("home.steps.importTitle"), body: copy("home.steps.importBody"), Screen: TopicsScreen },
  { title: copy("home.steps.draftTitle"), body: copy("home.steps.draftBody"), Screen: DraftScreen },
  { title: copy("home.steps.publishTitle"), body: copy("home.steps.publishBody"), Screen: CalendarScreen },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works">
      <SectionViewTracker section="solution_architecture" />
      <Heading level={2} className="max-w-[15ch]">
        {copy("home.steps.h2")}
      </Heading>
      <ol className="mt-10 grid gap-14 lg:mt-14 lg:grid-cols-3 lg:gap-8">
        {steps.map(({ title, body, Screen }, index) => (
          <li key={title} data-reveal="" style={{ "--i": index } as CSSProperties}>
            <Screen className="fade-foot h-80 rounded-b-none border-b-0" />
            <div className="border-t border-border pt-6">
              <span aria-hidden="true" className="type-label tabular-nums">
                0{index + 1}
              </span>
              <Heading level={3} className="mt-2.5">
                {title}
              </Heading>
              <p className="type-body mt-2.5 text-text-secondary">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
