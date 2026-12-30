import type { ReactNode } from "react";

import { Heading, Section } from "@/components/Section";
import { SignupLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";

/** The last thing on a page: one line, one action, and space around them. */
export function CloseBand({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <Section>
      <div data-reveal="" className="flex flex-col items-center border-t border-border pt-20 text-center lg:pt-32">
        {title ? (
          <Heading level={2} className="max-w-[18ch] lg:text-[4rem]">
            {title}
          </Heading>
        ) : null}
        {children}
      </div>
    </Section>
  );
}

/** Trial close. The trial note always travels with the button. */
export function CTA({ title, section, children }: { title: string; section: string; children?: ReactNode }) {
  return (
    <CloseBand title={title}>
      <Button className="mt-8 w-full sm:w-auto" asChild>
        <SignupLink plan="starter" section={section}>
          {copy("nav.bar.trial")}
        </SignupLink>
      </Button>
      <p className="type-small mt-4 text-balance text-text-tertiary">{copy("shared.action.trialNote")}</p>
      {children ? <div className="mt-3">{children}</div> : null}
    </CloseBand>
  );
}
