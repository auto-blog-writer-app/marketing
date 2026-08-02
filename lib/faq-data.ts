export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "Is there a free trial?",
    answer:
      "Yes. Every paid plan includes a 3-day free trial with no credit card required. You can explore the full workflow before committing.",
  },
  {
    question: "How do paid plans work?",
    answer:
      "Start a free trial on any plan and upgrade or downgrade at any time. Higher tiers unlock more AI throughput, analytics, research automation, and additional workspace capacity.",
  },
  {
    question: "Will Google penalize AI-generated content?",
    answer:
      "Google's guidance is that it rewards helpful content regardless of how it is produced, and penalizes low-quality content made to manipulate rankings. AutoBlogWriter is built for the former: every post is researched, structured for search intent, styled to match your site, and shipped with validated metadata and schema — and you can edit anything before it publishes.",
  },
  {
    question: "Is this just an AI blog writer?",
    answer:
      "No. The goal is not just content generation. AutoBlogWriter enforces metadata, schema, publishing cadence, and workflow reliability so SEO execution stays consistent over time.",
  },
  {
    question: "Do I need to build a blog backend?",
    answer:
      "No. AutoBlogWriter acts as the managed content layer for drafts, metadata, schema, and scheduling. Your application renders the UI, without maintaining a separate CMS.",
  },
  {
    question: "Can I control the final content?",
    answer:
      "Yes. Every post is fully editable before publishing. You can update copy, metadata, and scheduling settings at any time.",
  },
  {
    question: "How does SEO metadata and schema work?",
    answer:
      "Metadata fields and structured data are generated and validated automatically so titles, descriptions, canonicals, and schema stay consistent and indexing-ready.",
  },
  {
    question: "What platforms does this support?",
    answer:
      "First-class Next.js support with drop-in React components, framework-agnostic helpers for Remix, Astro, and Express, a WordPress plugin, a Shopify integration, and a REST API plus CLI for everything else. Integrations expand over time while maintaining consistent SEO enforcement.",
  },
  {
    question: "Can I manage multiple products or clients?",
    answer:
      "Yes. Multi-workspace support lets you run independent content pipelines with separate positioning, context, and publishing schedules.",
  },
  {
    question: "What happens if I cancel?",
    answer:
      "Your paid access remains active through the current billing period. After that, your account is suspended and you lose access to paid features, but your existing drafts are preserved.",
  },
];

const HOMEPAGE_QUESTIONS = [
  "Will Google penalize AI-generated content?",
  "Is this just an AI blog writer?",
  "Is there a free trial?",
  "How do paid plans work?",
  "What platforms does this support?",
];

export const homepageFaqs: FaqItem[] = HOMEPAGE_QUESTIONS.map(
  (question) => faqs.find((faq) => faq.question === question),
).filter((faq): faq is FaqItem => Boolean(faq));
