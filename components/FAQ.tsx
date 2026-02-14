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
        question: "Is there a free plan?",
        answer: "Yes! The Free plan includes 5 AI articles per month, 20 idea generations, and 10 polish edits — enough to try everything out. No credit card required.",
    },
    {
        question: "What counts as an AI article?",
        answer: "Each AI-generated draft (single or batch) counts as one article toward your monthly limit. Idea generations, polish edits, and selection edits do not count as articles — they have their own separate limits on the Free plan and are unlimited on paid plans.",
    },
    {
        question: "How does the AI generation work?",
        answer: "You pick a topic (or let the Idea Generator suggest one). Our AI researches top-ranking content, then writes a unique, structured post with keyword optimization and meta tags built in.",
    },
    {
        question: "Can I edit the posts before publishing?",
        answer: "Absolutely. Every post lands in your dashboard for review before it goes live. Edit, approve, or reschedule — you always have full control.",
    },
    {
        question: "Is there a free trial?",
        answer: "Yes — every new signup gets a 14-day Pro trial with no credit card required. You'll have access to all Pro features including 50 AI articles, image generation, and GA4 analytics. After 14 days, your account downgrades to the Free plan unless you subscribe.",
    },
    {
        question: "Can I switch plans?",
        answer: "Yes, you can upgrade or downgrade at any time. When you upgrade, you get immediate access to the new plan's limits. When you downgrade, your current plan stays active until the end of the billing period.",
    },
    {
        question: "What happens when I hit my limit?",
        answer: "You'll see a clear message explaining which limit you've reached and how to upgrade. Your existing content is never affected — you just can't generate new AI content until the next billing period or until you upgrade.",
    },
    {
        question: "Does it work with my existing Next.js site?",
        answer: "Yes. Install the SDK, drop in the React components, and your blog is live. Works with any Next.js app using the App Router.",
    },
    {
        question: "What happens if I cancel?",
        answer: "If you cancel, you keep all the content generated so far. Your subscription will remain active until the end of the current billing cycle, then you'll be moved to the Free plan.",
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
