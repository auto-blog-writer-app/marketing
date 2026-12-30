import "server-only";

import type { PricingCard, PricingText } from "@/components/Pricing";
import { copy } from "./copy";
import {
  annualTotal,
  monthlyRate,
  planList,
  plans,
  type BillingPeriod,
  type MarketingPlan,
} from "./marketing-plans";

export const planFit = {
  starter: copy("pricing.cards.starter"),
  growth: copy("pricing.cards.growth"),
  scale: copy("pricing.cards.scale"),
};

const planAction = {
  starter: copy("nav.bar.trial"),
  growth: copy("pricing.cards.chooseGrowth"),
  scale: copy("pricing.cards.chooseScale"),
};

function perMonth(plan: MarketingPlan, period: BillingPeriod): string {
  return copy("pricing.frequency.perMonth", { rate: monthlyRate(plan, period) });
}

function announcement(period: BillingPeriod, label: string): string {
  return copy("pricing.frequency.announcement", {
    period: label,
    starter: monthlyRate(plans.starter, period),
    growth: monthlyRate(plans.growth, period),
    scale: monthlyRate(plans.scale, period),
  });
}

export const pricingCards: PricingCard[] = planList.map((plan) => ({
  id: plan.id,
  name: plan.name,
  fit: planFit[plan.id],
  allowance: copy(plan.businesses === 1 ? "pricing.cards.one" : "pricing.cards.many", {
    posts: plan.posts,
    images: plan.images,
    businesses: plan.businesses,
  }),
  action: planAction[plan.id],
  price: { monthly: perMonth(plan, "monthly"), annual: perMonth(plan, "annual") },
  yearCharge: copy("pricing.frequency.yearCharge", { total: annualTotal(plan) }),
}));

const periods = {
  monthly: copy("pricing.frequency.month"),
  annual: copy("pricing.frequency.year"),
};

export const pricingText: PricingText = {
  legend: copy("pricing.frequency.legend"),
  periods,
  announcements: {
    monthly: announcement("monthly", periods.monthly),
    annual: announcement("annual", periods.annual),
  },
  currency: copy("shared.action.currency"),
  intent: copy("pricing.cards.intent"),
  trialPlan: copy("visual.pricing.trial"),
};

const included = (value: boolean) =>
  copy(value ? "pricing.details.yes" : "pricing.details.no");

/** One array feeds the desktop table and the phone lists. */
export const planFeatures: Array<{ label: string; value: (plan: MarketingPlan) => string }> = [
  { label: copy("pricing.details.posts"), value: (plan) => String(plan.posts) },
  { label: copy("pricing.details.images"), value: (plan) => String(plan.images) },
  { label: copy("pricing.details.businesses"), value: (plan) => String(plan.businesses) },
  { label: copy("pricing.details.analytics"), value: (plan) => included(plan.analytics) },
  { label: copy("pricing.details.keywords"), value: (plan) => included(plan.keywordResearch) },
  { label: copy("pricing.details.support"), value: (plan) => included(plan.prioritySupport) },
];
