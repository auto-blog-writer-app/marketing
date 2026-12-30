import "server-only";

import { copy, releaseCopy } from "./copy";
import { annualTotal, plans } from "./marketing-plans";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

type FaqGroup = {
  id: string;
  title: string;
  items: FaqItem[];
};

const faqs = {
  "setup.sites": { question: copy("faq.setup.sitesQ"), answer: copy("faq.setup.sitesA") },
  "setup.start": { question: copy("faq.setup.startQ"), answer: copy("faq.setup.startA") },
  "setup.details": { question: copy("faq.setup.detailsQ"), answer: copy("faq.setup.detailsA") },
  "writing.ai": { question: copy("faq.writing.aiQ"), answer: copy("faq.writing.aiA") },
  "writing.review": { question: copy("faq.writing.reviewQ"), answer: copy("faq.writing.reviewA") },
  "writing.score": { question: copy("faq.writing.scoreQ"), answer: copy("faq.writing.scoreA") },
  "writing.errors": { question: copy("faq.writing.errorsQ"), answer: copy("faq.writing.errorsA") },
  "writing.visibility": {
    question: copy("faq.writing.visibilityQ"),
    answer: copy("faq.writing.visibilityA"),
  },
  "billing.trial": { question: copy("faq.billing.trialQ"), answer: copy("faq.billing.trialA") },
  "billing.count": { question: copy("faq.billing.countQ"), answer: copy("faq.billing.countA") },
  "billing.upgrade": {
    question: copy("faq.billing.upgradeQ"),
    answer: copy("faq.billing.upgradeA"),
  },
  "billing.annual": {
    question: copy("faq.billing.annualQ"),
    answer: copy("faq.billing.annualA", {
      starterAnnual: annualTotal(plans.starter),
      growthAnnual: annualTotal(plans.growth),
      scaleAnnual: annualTotal(plans.scale),
    }),
  },
  "billing.cancel": { question: copy("faq.billing.cancelQ"), answer: copy("faq.billing.cancelA") },
};

export type FaqId = keyof typeof faqs;

export function getFaqs(ids: FaqId[]): FaqItem[] {
  return ids.map((id) => ({ id, ...faqs[id] }));
}

export const homeFaqs = getFaqs([
  "setup.sites",
  "writing.review",
  "writing.score",
  "billing.trial",
]);

export const billingFaqs = getFaqs([
  "billing.trial",
  "billing.count",
  "billing.upgrade",
  "billing.annual",
  "billing.cancel",
]);

/** Exists only once the release that supports it is on. */
function noWebsiteFaq(): FaqItem[] {
  const question = releaseCopy("next.self.noneQ");
  const answer = releaseCopy("next.self.noneA");
  return question && answer ? [{ id: "setup.none", question, answer }] : [];
}

export const faqGroups: FaqGroup[] = [
  {
    id: "setup",
    title: copy("faq.setup.h2"),
    items: [...getFaqs(["setup.sites", "setup.start", "setup.details"]), ...noWebsiteFaq()],
  },
  {
    id: "writing",
    title: copy("faq.writing.h2"),
    items: getFaqs([
      "writing.ai",
      "writing.review",
      "writing.score",
      "writing.errors",
      "writing.visibility",
    ]),
  },
  { id: "billing", title: copy("faq.billing.h2"), items: billingFaqs },
];
