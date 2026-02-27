import Link from "next/link";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "FAQ | AutoBlogWriter";
const description =
  "Answers to common questions about AutoBlogWriter APIs, SDK workflows, pricing, integrations, and developer-led SEO automation.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/faq",
  type: "article",
});

const faqs = [
  {
    id: 1,
    question: "Is there a free trial?",
    answer:
      "Yes. Every paid plan includes a 3-day free trial with no credit card required. You can explore the full workflow before committing.",
  },
  {
    id: 2,
    question: "How do paid plans work?",
    answer:
      "Start a free trial on any plan and upgrade or downgrade at any time. Higher tiers unlock more AI throughput, analytics, research automation, and additional workspace capacity.",
  },
  {
    id: 3,
    question: "Is this just an AI blog writer?",
    answer:
      "No. The goal is not just content generation. Autoblogwriter enforces metadata, schema, publishing cadence, and workflow reliability so SEO execution stays consistent over time.",
  },
  {
    id: 4,
    question: "Do I need to build a blog backend?",
    answer:
      "No. Autoblogwriter acts as the managed content layer for drafts, metadata, schema, and scheduling. Your application renders the UI, without maintaining a separate CMS.",
  },
  {
    id: 5,
    question: "Can I control the final content?",
    answer:
      "Yes. Every post is fully editable before publishing. You can update copy, metadata, and scheduling settings at any time.",
  },
  {
    id: 6,
    question: "How does SEO metadata and schema work?",
    answer:
      "Metadata fields and structured data are generated and validated automatically so titles, descriptions, canonicals, and schema stay consistent and indexing-ready.",
  },
  {
    id: 7,
    question: "What platforms does this support?",
    answer:
      "Autoblogwriter works with modern app stacks and supports structured publishing workflows. Integrations expand over time while maintaining consistent SEO enforcement.",
  },
  {
    id: 8,
    question: "Can I manage multiple products or clients?",
    answer:
      "Yes. Multi-workspace support lets you run independent content pipelines with separate positioning, context, and publishing schedules.",
  },
  {
    id: 9,
    question: "What happens if I cancel?",
    answer:
      "Your paid access remains active through the current billing period. After that, your account is suspended and you lose access to paid features, but your existing drafts are preserved.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-8">
          <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
            Frequently asked questions
          </h1>
          <p className="mt-6 max-w-2xl text-base/7 text-gray-600">
            Have a different question and can&apos;t find the answer you&apos;re looking for? Reach out to our support team by{" "}
            <Link href="/contact" className="font-semibold text-indigo-600 hover:text-indigo-500">
              sending us an email
            </Link>{" "}
            and we&apos;ll get back to you as soon as we can.
          </p>
          <div className="mt-20">
            <dl className="space-y-16 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:gap-y-16 sm:space-y-0 lg:grid-cols-3 lg:gap-x-10">
              {faqs.map((faq) => (
                <div key={faq.id}>
                  <dt className="text-base/7 font-semibold text-gray-900">{faq.question}</dt>
                  <dd className="mt-2 text-base/7 text-gray-600">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
