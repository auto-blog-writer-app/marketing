"use client";

import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const faqs = [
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
    question: "Is this just an AI blog writer?",
    answer:
      "No. The goal is not just content generation. Autoblogwriter enforces metadata, schema, publishing cadence, and workflow reliability so SEO execution stays consistent over time.",
  },
  {
    question: "Do I need to build a blog backend?",
    answer:
      "No. Autoblogwriter acts as the managed content layer for drafts, metadata, schema, and scheduling. Your application renders the UI, without maintaining a separate CMS.",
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
      "Autoblogwriter works with modern app stacks and supports structured publishing workflows. Integrations expand over time while maintaining consistent SEO enforcement.",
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

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          className="mx-auto max-w-[58rem] text-center mb-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            FAQ
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl"
          >
            Questions teams ask before switching
          </motion.h2>
        </motion.div>
        <motion.div
          className="mx-auto max-w-3xl"
          initial="hidden"
          whileInView="visible"
          variants={staggerContainer}
          viewport={viewportConfig}
        >
          <Accordion
            type="single"
            collapsible
            className="flex flex-col gap-3"
            onValueChange={(value) => {
              if (!value) {
                return;
              }

              const itemIndex = Number(value.replace("item-", ""));
              const item = Number.isNaN(itemIndex) ? undefined : faqs[itemIndex];
              trackMarketingEvent("marketing_faq_opened", {
                section: "faq",
                position: "faq",
                faq_index: itemIndex,
                faq_question: item?.question ?? "",
              });
            }}
          >
            {faqs.map((faq, index) => (
              <motion.div key={faq.question} variants={fadeInUp}>
                <AccordionItem value={`item-${index}`}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
