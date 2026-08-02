"use client";

import { useRef } from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const frequencies = [
  { value: "monthly", label: "Monthly" },
  { value: "annually", label: "Annually" },
] as const;

const tiers = [
  {
    id: "tier-starter",
    name: "Starter",
    description: "For casual bloggers getting started.",
    price: { monthly: "$19", annually: "$14" },
    features: [
      "5 AI articles / month",
      "10 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "CLI, SDK & Components",
      "SEO scorer + metadata",
      "1 workspace",
    ],
    cta: "Start Free Trial",
    href: getSignupUrl("starter"),
    featured: false,
  },
  {
    id: "tier-growth",
    name: "Growth",
    description: "For growing content teams.",
    price: { monthly: "$49", annually: "$37" },
    features: [
      "25 AI articles / month",
      "50 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "GA4 analytics integration",
      "Keyword & competitor research",
      "CLI, SDK & Components",
      "SEO diagnostics",
      "3 workspaces",
    ],
    cta: "Start Free Trial",
    href: getSignupUrl("growth"),
    featured: true,
  },
  {
    id: "tier-scale",
    name: "Scale",
    description: "For high-volume publishing.",
    price: { monthly: "$149", annually: "$119" },
    features: [
      "200 AI articles / month",
      "400 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "GA4 analytics integration",
      "Research automation",
      "CLI, SDK & Components",
      "10 workspaces",
      "Priority API support",
    ],
    cta: "Get Started",
    href: getSignupUrl("scale"),
    featured: false,
  },
];

export function Pricing() {
  const didTrackSection = useRef(false);

  return (
    <motion.form
      id="pricing"
      className="group/tiers bg-background py-24 sm:py-32"
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      onViewportEnter={() => {
        if (didTrackSection.current) return;
        didTrackSection.current = true;
        trackMarketingEvent("marketing_section_viewed", {
          section: "pricing",
          position: "pricing",
        });
      }}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2 variants={fadeInUp} className="text-sm/7 font-semibold text-primary uppercase tracking-wide">
            Pricing
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-2 text-balance text-5xl font-semibold tracking-tight text-foreground sm:text-6xl">
            Pricing that grows with you
          </motion.p>
        </div>
        <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-pretty text-center text-lg font-medium text-text-secondary sm:text-xl/8">
          No hidden fees. No complex limits. Just strict pipeline enforcement that scales with your growth.
        </motion.p>

        <motion.div variants={fadeInUp} className="mt-16 flex justify-center">
          <fieldset aria-label="Payment frequency">
            <div className="grid grid-cols-2 gap-x-1 rounded-full p-1 text-center text-xs/5 font-semibold ring-1 ring-inset ring-border bg-surface-2">
              {frequencies.map((frequency, index) => (
                <label key={frequency.value} className="group relative rounded-full px-4 py-1.5 cursor-pointer has-[:checked]:bg-primary">
                  <input
                    defaultValue={frequency.value}
                    defaultChecked={index === 0}
                    name="frequency"
                    type="radio"
                    className="absolute inset-0 appearance-none rounded-full"
                    onChange={() => trackMarketingEvent("marketing_billing_toggle_changed", {
                      section: "pricing",
                      billing_period: frequency.value,
                    })}
                  />
                  <span className="text-text-secondary group-has-[:checked]:text-primary-foreground">{frequency.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </motion.div>

        <motion.div variants={fadeInUp} className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              data-featured={tier.featured ? 'true' : undefined}
              className="group/tier rounded-3xl p-8 ring-1 ring-border bg-surface-1 data-[featured]:ring-2 data-[featured]:ring-primary xl:p-10 transition-all duration-300 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-x-4">
                <h3
                  id={tier.id}
                  className="text-lg/8 font-semibold text-foreground group-data-[featured]/tier:text-primary"
                >
                  {tier.name}
                </h3>
                <p className="rounded-full bg-primary/10 px-2.5 py-1 text-xs/5 font-semibold text-primary group-[:not([data-featured])]/tier:hidden">
                  Most popular
                </p>
              </div>
              <p className="mt-4 text-sm/6 text-text-secondary">{tier.description}</p>

              <p className="mt-6 flex items-baseline gap-x-1 group-[:not(:has([name=frequency][value=monthly]:checked))]/tiers:hidden">
                <span className="text-4xl font-semibold tracking-tight text-foreground">{tier.price.monthly}</span>
                <span className="text-sm/6 font-semibold text-text-secondary">/mo</span>
              </p>
              <p className="mt-6 flex items-baseline gap-x-1 group-[:not(:has([name=frequency][value=annually]:checked))]/tiers:hidden">
                <span className="text-4xl font-semibold tracking-tight text-foreground">{tier.price.annually}</span>
                <span className="text-sm/6 font-semibold text-text-secondary">/mo <span className="text-xs font-normal opacity-70"> (billed annually)</span></span>
              </p>

              <Link
                href={tier.href}
                aria-describedby={tier.id}
                onClick={() => {
                  trackMarketingEvent("marketing_pricing_plan_selected", {
                    section: "pricing",
                    position: "pricing_card",
                    plan_name: tier.name.toLowerCase(),
                    cta_label: tier.cta,
                    cta_destination: tier.href,
                  });
                }}
                className="mt-6 block w-full rounded-md px-3 py-2 text-center text-sm/6 font-semibold text-primary ring-1 ring-inset ring-primary/20 hover:ring-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary group-data-[featured]/tier:bg-primary group-data-[featured]/tier:text-primary-foreground group-data-[featured]/tier:shadow-sm group-data-[featured]/tier:ring-0 group-data-[featured]/tier:hover:bg-primary/90 transition-colors"
              >
                {tier.cta}
              </Link>

              <ul role="list" className="mt-8 space-y-3 text-sm/6 text-text-secondary xl:mt-10">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-x-3">
                    <Check aria-hidden="true" className="h-5 w-5 flex-none text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.form>
  );
}
