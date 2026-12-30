"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import type { FaqItem } from "@/lib/faq-data";

/** Question rows. The page supplies the heading and any links after the answers. */
export function FAQ({ items, section }: { items: FaqItem[]; section: string }) {
  return (
    <Accordion className="w-full">
      {items.map((item, index) => (
        <AccordionItem
          key={item.id}
          onToggle={(event) => {
            if (event.currentTarget.open) {
              trackMarketingEvent("marketing_faq_opened", {
                section,
                position: section,
                faq_index: index,
                faq_question: item.question,
              });
            }
          }}
        >
          <AccordionTrigger>
            <h3 className="text-base leading-6 font-medium lg:text-[1.0625rem]">{item.question}</h3>
          </AccordionTrigger>
          <AccordionContent>{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
