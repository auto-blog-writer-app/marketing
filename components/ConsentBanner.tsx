"use client";

import { useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { setConsent, type ConsentChoice } from "@/lib/consent";

export type ConsentText = {
  title: string;
  body: string;
  privacy: string;
  accept: string;
  decline: string;
  saved: string;
};

/** Two identical controls, so neither choice is easier than the other. */
export function ConsentButtons({
  text,
  onChoose,
}: {
  text: ConsentText;
  onChoose: (choice: ConsentChoice) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Button type="button" variant="outline" size="compact" onClick={() => onChoose("accepted")}>
        {text.accept}
      </Button>
      <Button type="button" variant="outline" size="compact" onClick={() => onChoose("declined")}>
        {text.decline}
      </Button>
    </div>
  );
}

/** In the server HTML on every page. CSS hides it once html[data-consent] holds a choice. */
export function ConsentBanner({ text }: { text: ConsentText }) {
  const [saved, setSaved] = useState(false);

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setSaved(true);
    // The band disappears, so move focus on to the next control in the page.
    document.querySelector<HTMLElement>("[data-home-link]")?.focus({ preventScroll: true });
  };

  return (
    <>
      <section
        aria-labelledby="consent-title"
        className="consent-band relative z-10 border-b border-border bg-surface-2"
      >
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
          <div className="type-small">
            {/* Not a heading element: the H1 stays the first heading on the page. */}
            <p id="consent-title" className="font-medium">
              {text.title}
            </p>
            <p className="text-text-secondary">
              {text.body}{" "}
              <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">
                {text.privacy}
              </Link>
            </p>
          </div>
          <div className="lg:w-64 lg:shrink-0">
            <ConsentButtons text={text} onChoose={choose} />
          </div>
        </div>
      </section>
      <p role="status" className="sr-only">
        {saved ? text.saved : ""}
      </p>
    </>
  );
}
