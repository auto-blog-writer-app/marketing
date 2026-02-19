"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { Check, X } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const tiers = [
  {
    name: "Free",
    monthlyPrice: "$0",
    annualPrice: "$0",
    description: "For personal blogs and developers evaluating.",
    features: [
      "3 AI articles / month",
      "3 AI image generations / month",
      "20 idea generations / month",
      "10 ai edits / month",
      "SEO metadata helpers",
      "React components + SDK",
      "1 workspace",
      "1 API key",
    ],
    excluded: [
      "Auto Scheduler",
      "Assistant research",
      "GA4 analytics",
      "Content performance",
    ],
    cta: "Get Started Free",
    href: getSignupUrl(),
    featured: false,
  },
  {
    name: "Pro",
    monthlyPrice: "$39",
    annualPrice: "$29",
    description: "For content marketers and indie hackers.",
    features: [
      "50 AI articles / month",
      "100 AI image generations / month",
      "Unlimited idea generations",
      "Unlimited ai edits",
      "Auto Scheduler",
      "Google Analytics integration",
      "3 workspaces",
      "Unlimited scheduled posts",
      "5 API keys",
    ],
    excluded: ["Assistant research","Content performance", "Priority support"],
    cta: "Start 14-Day Free Trial",
    href: getSignupUrl("pro"),
    featured: true,
  },
  {
    name: "Business",
    monthlyPrice: "$99",
    annualPrice: "$79",
    description: "For multi-blog teams and growing orgs.",
    features: [
      "200 AI articles / month",
      "300 AI image generations / month",
      "Unlimited idea generations",
      "Unlimited ai edits",
      "Auto Scheduler",
      "Assistant research",
      "GA4 analytics",
      "Content performance",
      "10 workspaces",
      "Unlimited scheduled posts",
      "20 API keys",
      "Priority support",
    ],
    excluded: ["Dedicated support"],
    cta: "Start 14-Day Free Trial",
    href: getSignupUrl("business"),
    featured: false,
  },
  {
    name: "Enterprise",
    monthlyPrice: "Custom",
    annualPrice: "Custom",
    description: "For agencies and large organizations.",
    features: [
      "Unlimited AI articles",
      "Unlimited AI images",
      "Unlimited idea generations",
      "Unlimited ai edits",
      "Auto Scheduler",
      "Assistant research",
      "GA4 analytics",
      "Content performance",
      "Unlimited workspaces",
      "Unlimited scheduled posts",
      "Unlimited API keys",
      "Dedicated support",
    ],
    excluded: [],
    cta: "Contact Sales",
    href: "/contact",
    featured: false,
  },
];

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({});
  const didTrackSection = useRef(false);
  const defaultVisibleItems = 6;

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

        <motion.div
          className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-10"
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
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-wide uppercase">
            Pricing
          </motion.p>
          <motion.h2 variants={fadeInUp} className="font-display text-3xl font-bold sm:text-4xl md:text-5xl max-w-3xl">
            Start free. Upgrade when your content engine scales.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl">
            Every paid plan includes a 14-day free trial. No credit card required.
          </motion.p>
        </motion.div>

        <motion.div
          className="mx-auto mb-12 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportConfig}
        >
          <span className={`text-sm font-medium ${!isAnnual ? "text-foreground" : "text-text-secondary"}`}>
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isAnnual}
            onClick={() => setIsAnnual(!isAnnual)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${isAnnual ? "bg-primary" : "bg-border"}`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${isAnnual ? "translate-x-5" : "translate-x-0"}`}
            />
          </button>
          <span className={`text-sm font-medium ${isAnnual ? "text-foreground" : "text-text-secondary"}`}>
            Annual
          </span>
          {isAnnual && (
            <span className="ml-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              Save up to 26%
            </span>
          )}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 items-start max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {tiers.map((tier) => {
            const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;
            const isCustom = price === "Custom";
            const tierItems = [
              ...tier.features.map((feature) => ({ feature, isIncluded: true })),
              ...tier.excluded.map((feature) => ({ feature, isIncluded: false })),
            ];
            const isExpanded = expandedTiers[tier.name] ?? false;
            const visibleItems = isExpanded ? tierItems : tierItems.slice(0, defaultVisibleItems);
            const hasMoreItems = tierItems.length > defaultVisibleItems;
            const collapsedCardHeightClass = !isExpanded ? "min-h-[34rem]" : "";

            return (
              <motion.div
                key={tier.name}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-200 ${
                  tier.featured
                    ? "border-[var(--border-accent)] bg-surface-2 glow-accent scale-[1.02] z-10"
                    : "border-border bg-surface-2 hover:border-border-hover"
                } ${collapsedCardHeightClass}`}
              >
                {tier.featured && (
                  <div className="absolute -top-3.5 left-0 right-0 mx-auto w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-display text-lg font-bold mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-display text-4xl font-bold">{price}</span>
                    {!isCustom && <span className="text-text-secondary text-sm">/month</span>}
                  </div>
                  {isAnnual && !isCustom && price !== "$0" && (
                    <p className="text-xs text-text-secondary">billed annually</p>
                  )}
                  <p className="text-text-secondary text-sm mt-1">{tier.description}</p>
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {visibleItems.map((item) => (
                    <li
                      key={`${tier.name}-${item.feature}`}
                      className={`flex items-start gap-2.5 text-sm ${item.isIncluded ? "text-text-secondary" : "text-text-secondary/50"}`}
                    >
                      {item.isIncluded ? (
                        <Check className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      ) : (
                        <X className="h-4 w-4 text-text-secondary/30 shrink-0 mt-0.5" />
                      )}
                      {item.feature}
                    </li>
                  ))}
                </ul>
                {hasMoreItems && (
                  <button
                    type="button"
                    className="mb-6 w-fit text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                    onClick={() =>
                      setExpandedTiers((prev) => ({
                        ...prev,
                        [tier.name]: !isExpanded,
                      }))
                    }
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Show less" : `See more (${tierItems.length - defaultVisibleItems})`}
                  </button>
                )}
                <Button variant={tier.featured ? "accent" : "outline"} className="w-full" asChild>
                  <Link
                    href={tier.href}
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
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
