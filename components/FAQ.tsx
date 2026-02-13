"use client"

import { motion } from "framer-motion"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"

const faqs = [
    {
        question: "How does the AI generation work?",
        answer: "You pick a topic (or let the Idea Generator suggest one). Our AI researches top-ranking content, then writes a unique, structured post with keyword optimization and meta tags built in.",
    },
    {
        question: "Can I edit the posts before publishing?",
        answer: "Absolutely. Every post lands in your dashboard for review before it goes live. Edit, approve, or reschedule — you always have full control.",
    },
    {
        question: "Does it work with my existing Next.js site?",
        answer: "Yes. Install the SDK, drop in the React components, and your blog is live. Works with any Next.js app using the App Router.",
    },
    {
        question: "What happens if I cancel?",
        answer: "If you cancel, you keep all the content generated so far. Your subscription will remain active until the end of the current billing cycle.",
    },
    {
        question: "Is there a free trial?",
        answer: "Yes, every plan comes with a 14-day free trial. No credit card required.",
    },
]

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
                        Frequently asked questions
                    </motion.h2>
                </motion.div>
                <motion.div
                    className="mx-auto max-w-3xl"
                    initial="hidden"
                    whileInView="visible"
                    variants={staggerContainer}
                    viewport={viewportConfig}
                >
                    <Accordion type="single" collapsible className="flex flex-col gap-3">
                        {faqs.map((faq, index) => (
                            <motion.div key={index} variants={fadeInUp}>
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
    )
}
