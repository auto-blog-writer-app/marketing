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
    question: "Is there a free plan?",
    answer:
      "Yes. The Free plan gives you enough capacity to validate workflow fit before you upgrade.",
  },
  {
    question: "What happens during the free trial?",
    answer:
      "Paid plans include a 14-day trial with no credit card required so you can evaluate generation quality, scheduling, and SDK integration.",
  },
  {
    question: "Do I need to build a blog backend?",
    answer:
      "No. Autoblogwriter runs the managed content layer for drafts, metadata, and scheduling, so you do not need to build a custom blog backend.",
  },
  {
    question: "Can I still control final content?",
    answer:
      "Yes. Every post is editable before publish. You can update copy, metadata, and schedule settings from your workspace.",
  },
  {
    question: "How does SEO metadata work?",
    answer:
      "Autoblogwriter generates metadata fields and integrates with Next.js helpers so titles, descriptions, Open Graph fields, and sitemaps stay in sync.",
  },
  {
    question: "Does this support multiple products or clients?",
    answer:
      "Yes. Multi-workspace support lets you run independent content pipelines with separate context and publishing schedules.",
  },
  {
    question: "What happens if I cancel?",
    answer:
      "Your paid access remains active through the current billing period, then your account moves to the Free plan.",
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
