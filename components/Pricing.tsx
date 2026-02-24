"use client";

import { useRef } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const frequencies = [
  { value: "monthly", label: "Monthly", priceSuffix: "/mo", helperText: "" },
  { value: "annually", label: "Annually", priceSuffix: "/mo", helperText: "billed annually" },
] as const;

const tiers = [
  {
    id: "tier-starter",
    name: "Starter",
    monthlyPrice: "$19",
    annualPrice: "$14",
    description: "For casual bloggers getting started.",
    features: [
      "5 AI articles / month",
      "10 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "Next.js components + SDK",
      "SEO scorer + metadata",
      "1 workspace",
      "2 API keys",
      "Community support",
    ],
    excluded: [
      "GA4 analytics",
      "Content performance",
      "Research automation",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: getSignupUrl("starter"),
    featured: false,
  },
  {
    id: "tier-growth",
    name: "Growth",
    monthlyPrice: "$49",
    annualPrice: "$37",
    description: "For growing content teams.",
    features: [
      "25 AI articles / month",
      "50 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "GA4 analytics",
      "Content performance",
      "Research automation",
      "Next.js components + SDK",
      "SEO scorer + metadata",
      "3 workspaces",
      "5 API keys",
      "Email support (48h)",
    ],
    excluded: [
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: getSignupUrl("growth"),
    featured: true,
  },
  {
    id: "tier-scale",
    name: "Scale",
    monthlyPrice: "$149",
    annualPrice: "$119",
    description: "For high-volume teams.",
    features: [
      "100 AI articles / month",
      "200 AI images / month",
      "Unlimited AI topics & polish",
      "Auto scheduler",
      "GA4 analytics",
      "Content performance",
      "Research automation",
      "Next.js components + SDK",
      "SEO scorer + metadata",
      "10 workspaces",
      "20 API keys",
      "Priority support (24h)",
      "Dedicated support",
    ],
    excluded: [],
    cta: "Get Started",
    href: getSignupUrl("scale"),
    featured: false,
  },
];

export function Pricing() {
  const didTrackSection = useRef(false);

  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="mx-auto mb-10 max-w-2xl rounded-xl border border-[var(--border-accent)] bg-surface-2 px-6 py-4 text-center"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportConfig}
        >
          <p className="text-sm font-medium text-primary text-center">
            Founding Member Discount - 40% off your first year with code FOUNDER. <span className="text-text-secondary">Limited time only.</span>
          </p>
        </motion.div>

        <motion.form
          className="group/tiers"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          onViewportEnter={() => {
            if (didTrackSection.current) {
              return;
            }
            didTrackSection.current = true;
            trackMarketingEvent("marketing_section_viewed", {
              section: "pricing",
              position: "pricing",
            });
          }}
        >
          <div className="mx-auto max-w-4xl text-center">
            <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-wide uppercase">
              Pricing
            </motion.p>
            <motion.h2 variants={fadeInUp} className="mt-2 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              Try free for 3 days. No credit card required.
            </motion.h2>
            <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-lg text-text-secondary sm:text-xl/8">
              Plans are packaged around publishing throughput, workflow control, and team-level reliability.
            </motion.p>
          </div>

          <motion.div variants={fadeInUp} className="mt-12 flex justify-center">
            <fieldset aria-label="Payment frequency">
              <legend className="sr-only">Payment frequency</legend>
              <div className="grid grid-cols-2 gap-x-1 rounded-full border border-border bg-surface-2 p-1 text-center text-xs font-semibold">
                {frequencies.map((frequency, index) => (
                  <label
                    key={frequency.value}
                    className="group relative cursor-pointer rounded-full px-3 py-1.5 has-[:checked]:bg-primary"
                  >
                    <input
                      defaultValue={frequency.value}
                      defaultChecked={index === 0}
                      name="frequency"
                      type="radio"
                      className="absolute inset-0 appearance-none rounded-full"
                    />
                    <span className="text-text-secondary group-has-[:checked]:text-primary-foreground">
                      {frequency.label}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="isolate mx-auto mt-10 grid max-w-md grid-cols-1 gap-6 md:max-w-2xl md:grid-cols-2 lg:max-w-5xl lg:grid-cols-3"
          >
            {tiers.map((tier) => {
              const tierItems = [
                ...tier.features.map((feature) => ({ feature, isIncluded: true })),
                ...tier.excluded.map((feature) => ({ feature, isIncluded: false })),
              ];

              return (
                <div
                  key={tier.id}
                  data-featured={tier.featured ? "true" : undefined}
                  className="group/tier rounded-3xl border border-border bg-surface-2 p-8 transition-colors data-[featured]:border-[var(--border-accent)] data-[featured]:shadow-[0_0_0_1px_var(--border-accent)]"
                >
                  <div className="flex items-center justify-between gap-x-4">
                    <h3
                      id={tier.id}
                      className="font-display text-lg font-semibold text-foreground group-data-[featured]/tier:text-primary"
                    >
                      {tier.name}
                    </h3>
                    <p className="hidden rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary group-data-[featured]/tier:block">
                      Most popular
                    </p>
                  </div>

                  <p className="mt-4 text-sm/6 text-text-secondary">{tier.description}</p>

                  <p className="mt-6 flex items-baseline gap-x-1 group-[:not(:has([name=frequency][value=monthly]:checked))]/tiers:hidden">
                    <span className="font-display text-4xl font-semibold tracking-tight text-foreground">
                      {tier.monthlyPrice}
                    </span>
                    {tier.monthlyPrice !== "Custom" && (
                      <span className="text-sm/6 font-semibold text-text-secondary">
                        {frequencies[0].priceSuffix}
                      </span>
                    )}
                  </p>

                  <p className="mt-6 flex items-baseline gap-x-1 group-[:not(:has([name=frequency][value=annually]:checked))]/tiers:hidden">
                    <span className="font-display text-4xl font-semibold tracking-tight text-foreground">
                      {tier.annualPrice}
                    </span>
                    {tier.annualPrice !== "Custom" && (
                      <span className="text-sm/6 font-semibold text-text-secondary">
                        {frequencies[1].priceSuffix}
                      </span>
                    )}
                  </p>

                  {tier.monthlyPrice !== "Custom" && (
                    <p className="mt-1 text-xs text-text-secondary group-[:not(:has([name=frequency][value=annually]:checked))]/tiers:hidden">
                      {frequencies[1].helperText}
                    </p>
                  )}

                  <Button variant={tier.featured ? "accent" : "outline"} className="mt-6 w-full" asChild>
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
                        trackMarketingEvent("marketing_cta_clicked", {
                          section: "pricing",
                          position: "pricing_card",
                          plan_name: tier.name.toLowerCase(),
                          cta_label: tier.cta,
                          cta_destination: tier.href,
                        });
                      }}
                    >
                      {tier.cta}
                    </Link>
                  </Button>

                  <ul role="list" className="mt-8 space-y-3 text-sm/6 text-text-secondary">
                    {tierItems.map((item) => (
                      <li
                        key={`${tier.name}-${item.feature}`}
                        className={`flex gap-x-3 ${item.isIncluded ? "text-text-secondary" : "text-text-secondary/60"}`}
                      >
                        {item.isIncluded ? (
                          <Check aria-hidden="true" className="h-5 w-5 flex-none text-primary" />
                        ) : (
                          <X aria-hidden="true" className="h-5 w-5 flex-none text-text-tertiary" />
                        )}
                        {item.feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </motion.div>
        </motion.form>
      </div>
    </section>
  );
}
