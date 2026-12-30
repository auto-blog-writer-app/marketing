"use client";

import { useState } from "react";
import { LazyMotion, m, useReducedMotion } from "framer-motion";

import { SignupLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";
import type { BillingPeriod, PlanId } from "@/lib/marketing-plans";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { cn } from "@/lib/utils";

export type PricingCard = {
  id: PlanId;
  name: string;
  fit: string;
  allowance: string;
  action: string;
  price: Record<BillingPeriod, string>;
  yearCharge: string;
};

export type PricingText = {
  legend: string;
  periods: Record<BillingPeriod, string>;
  announcements: Record<BillingPeriod, string>;
  currency: string;
  intent: string;
  trialPlan: string;
};

const periods: BillingPeriod[] = ["monthly", "annual"];
const loadFeatures = () => import("framer-motion").then((library) => library.domAnimation);

export function Pricing({ cards, text }: { cards: PricingCard[]; text: PricingText }) {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [announcement, setAnnouncement] = useState("");
  const reduced = useReducedMotion();
  // Amounts move only after a choice, so the first render is plain text.
  const animate = announcement !== "" && !reduced;

  const choosePeriod = (next: BillingPeriod) => {
    setPeriod(next);
    setAnnouncement(text.announcements[next]);
    trackMarketingEvent("marketing_billing_toggle_changed", {
      section: "pricing",
      billing_period: next === "annual" ? "annually" : "monthly",
    });
  };

  return (
    <LazyMotion features={loadFeatures} strict>
      <div className="flex flex-col items-center gap-x-6 gap-y-1 lg:flex-row lg:justify-center">
        <fieldset>
          <legend className="sr-only">{text.legend}</legend>
          <div className="relative grid grid-cols-2 rounded-[0.625rem] border border-input bg-card p-1">
            <span
              aria-hidden="true"
              className={cn(
                "absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-foreground transition-transform duration-300 ease-out",
                period === "annual" && "translate-x-full",
              )}
            />
            {periods.map((value) => (
              <label
                key={value}
                className="relative flex min-h-11 cursor-pointer items-center justify-center rounded-md px-7 font-medium text-text-secondary transition-colors duration-300 has-checked:text-background has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-ring"
              >
                <input
                  type="radio"
                  name="billing-period"
                  value={value}
                  checked={period === value}
                  onChange={() => choosePeriod(value)}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                {text.periods[value]}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="type-small text-text-secondary">{text.currency}</p>
      </div>
      <p role="status" className="sr-only">
        {announcement}
      </p>

      <p className="type-small mt-2 max-w-[65ch] text-text-secondary lg:mx-auto lg:mt-5 lg:text-center">
        {text.intent}
      </p>

      <ul className="mt-4 grid w-full gap-3 text-left lg:mt-12 lg:grid-cols-3 lg:gap-6">
        {cards.map((card) => {
          const trial = card.id === "starter";
          return (
            <li key={card.id} className="flex">
              <div
                className={cn(
                  "panel grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 p-3.5 lg:flex lg:flex-col lg:items-stretch lg:gap-5 lg:p-8",
                  trial
                    ? "border-[var(--input)] bg-surface-2"
                    : "hover-line",
                )}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <h2 className="type-h3">{card.name}</h2>
                  {trial ? (
                    <span className="type-label">
                      {text.trialPlan}
                    </span>
                  ) : null}
                </div>
                <p className="type-small hidden min-h-[2.625rem] text-text-secondary lg:block">{card.fit}</p>
                <div className="text-right lg:min-h-[5.25rem] lg:text-left">
                  <p className="type-price overflow-hidden whitespace-nowrap lg:py-1 lg:text-[2.75rem]">
                    <m.span
                      key={period}
                      className="inline-block"
                      initial={animate ? { y: period === "annual" ? "40%" : "-40%", opacity: 0 } : false}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                    >
                      {card.price[period]}
                    </m.span>
                  </p>
                  {period === "annual" ? (
                    <p className="type-small text-text-secondary">{card.yearCharge}</p>
                  ) : null}
                </div>
                <p className="type-small col-span-2 text-text-secondary lg:min-h-[3.2rem] lg:border-t lg:border-border lg:pt-5 lg:text-base lg:text-foreground">
                  {card.allowance}
                </p>
                <Button
                  size="compact"
                  variant={trial ? "default" : "outline"}
                  className="col-span-2 mt-1 lg:mt-auto lg:min-h-12"
                  asChild
                >
                  <SignupLink
                    plan={card.id}
                    section="pricing"
                    position="pricing_card"
                    event="marketing_pricing_plan_selected"
                    eventProperties={{ plan_name: card.id }}
                  >
                    {card.action}
                  </SignupLink>
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </LazyMotion>
  );
}
