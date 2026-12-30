import type { CSSProperties } from "react";

import { PhotoSlot } from "@/components/PhotoSlot";
import { exampleIds } from "@/components/PostExample";
import { DraftScreen } from "@/components/ProductStudio";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy, releaseCopy } from "@/lib/copy";

export function HomeExamples() {
  const releasedAreas = releaseCopy("next.local.areas");

  return (
    <Section>
      <Heading level={2} className="max-w-[15ch]">
        {copy("home.examples.h2")}
      </Heading>
      {releasedAreas ? (
        <p className="type-body prose-cap mt-4 text-text-secondary">{releasedAreas}</p>
      ) : null}
      <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14 lg:gap-6">
        {exampleIds.map((id, index) => (
          <li key={id} data-reveal="" style={{ "--i": index % 2 } as CSSProperties}>
            <TrackedLink href={`/use-cases#${id}`} section="home_examples" className="group block rounded-2xl">
              <PhotoSlot
                id={id}
                sizes="(min-width: 75rem) 35rem, (min-width: 48rem) 48vw, 92vw"
                className="hover-line group-hover:border-border-hover"
                caption={
                  <>
                    <span className="type-label block">{copy(`examples.${id}.label`)}</span>
                    <span className="type-h3 mt-1 block max-w-[24ch] lg:text-[1.625rem] lg:leading-[1.16]">
                      {copy(`examples.${id}.question`)}
                    </span>
                  </>
                }
              >
                <DraftScreen id={id} titled={false} className="absolute top-6 right-0 bottom-0 left-6 rounded-r-none rounded-b-none border-r-0 border-b-0 lg:top-10 lg:left-10" />
              </PhotoSlot>
            </TrackedLink>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <p className="type-small prose-cap text-text-secondary">{copy("shared.action.regulated")}</p>
        <TrackedLink href="/use-cases" section="home_examples" className="btn-outline self-start lg:shrink-0 lg:self-auto">
          {copy("nav.bar.examples")}
        </TrackedLink>
      </div>
    </Section>
  );
}
