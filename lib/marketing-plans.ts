/**
 * The public plans. Numbers mirror the product's plan configuration
 * (api/src/config/plans.ts) and are the only copy of them on this site.
 */
export type PlanId = "starter" | "growth" | "scale";
export type BillingPeriod = "monthly" | "annual";

export type MarketingPlan = {
  id: PlanId;
  name: string;
  /** US cents a month, billed monthly. */
  monthlyCents: number;
  /** US cents a month, when the year is paid in advance. */
  annualMonthlyCents: number;
  posts: number;
  images: number;
  businesses: number;
  apiKeys: number;
  analytics: boolean;
  keywordResearch: boolean;
  prioritySupport: boolean;
};

export const plans: Record<PlanId, MarketingPlan> = {
  starter: {
    id: "starter",
    name: "Starter",
    monthlyCents: 1900,
    annualMonthlyCents: 1400,
    posts: 5,
    images: 10,
    businesses: 1,
    apiKeys: 2,
    analytics: false,
    keywordResearch: false,
    prioritySupport: false,
  },
  growth: {
    id: "growth",
    name: "Growth",
    monthlyCents: 4900,
    annualMonthlyCents: 3700,
    posts: 25,
    images: 50,
    businesses: 3,
    apiKeys: 5,
    analytics: true,
    keywordResearch: true,
    prioritySupport: false,
  },
  scale: {
    id: "scale",
    name: "Scale",
    monthlyCents: 14900,
    annualMonthlyCents: 11900,
    posts: 200,
    images: 400,
    businesses: 10,
    apiKeys: 20,
    analytics: true,
    keywordResearch: true,
    prioritySupport: true,
  },
};

export const planList: MarketingPlan[] = [plans.starter, plans.growth, plans.scale];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatUsd(cents: number): string {
  return usd.format(cents / 100);
}

/** The per-month figure for either billing period. */
export function monthlyRate(plan: MarketingPlan, period: BillingPeriod): string {
  return formatUsd(period === "annual" ? plan.annualMonthlyCents : plan.monthlyCents);
}

export function annualTotal(plan: MarketingPlan): string {
  return formatUsd(plan.annualMonthlyCents * 12);
}
