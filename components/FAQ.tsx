"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { faqs as allFaqs, type FaqItem } from "@/lib/faq-data";

export function FAQ({ items }: { items?: FaqItem[] }) {
  const faqs = items ?? allFaqs;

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
          {items && (
            <motion.p variants={fadeInUp} className="mt-8 text-center text-sm text-text-secondary">
              <Link
                href="/faq"
                className="font-semibold text-primary hover:text-(--accent-hover) transition-colors"
                onClick={() =>
                  trackMarketingEvent("marketing_nav_clicked", {
                    section: "faq",
                    position: "faq_see_all",
                  })
                }
              >
                See all questions →
              </Link>
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
