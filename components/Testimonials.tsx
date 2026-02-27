"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"
import { trackMarketingEvent } from "@/lib/marketingAnalytics"

const testimonials = [
    {
        quote: "We dropped the BlogList component into our Next.js app and had a full blog running in under an hour. The SEO helpers are a game-changer.",
        name: "Sarah Chen",
        title: "Head of Growth, Synthwave",
    },
    {
        quote: "The topic generator finds angles we never would have thought of. Combined with the auto-scheduler, our content pipeline runs itself.",
        name: "Marcus Rivera",
        title: "CTO, Stackframe",
    },
    {
        quote: "Finally, a content tool built for developers. The React components are clean, the webhooks just work, and the scheduling is rock solid.",
        name: "Aisha Patel",
        title: "Founder, Devloop",
    },
]

export function Testimonials() {
    const didTrackSection = useRef(false);

    return (
        <motion.section
            className="relative py-24 md:py-32"
            viewport={viewportConfig}
            onViewportEnter={() => {
                if (didTrackSection.current) return;
                didTrackSection.current = true;
                trackMarketingEvent("marketing_section_viewed", { section: "testimonials" });
            }}
        >
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    className="mx-auto max-w-[58rem] text-center mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                        Testimonials
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl font-bold sm:text-4xl md:text-5xl"
                    >
                        What developers are saying
                    </motion.h2>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    {testimonials.map((t) => (
                        <motion.div
                            key={t.name}
                            variants={fadeInUp}
                            className="relative rounded-2xl border border-border bg-surface-2 p-8"
                        >
                            <span className="absolute top-4 right-6 text-6xl font-display font-bold text-black/[0.04] select-none pointer-events-none leading-none">
                                &ldquo;
                            </span>
                            <p className="text-foreground text-sm leading-relaxed mb-6 relative z-10">
                                &ldquo;{t.quote}&rdquo;
                            </p>
                            <div className="relative z-10">
                                <p className="font-display font-bold text-sm">{t.name}</p>
                                <p className="text-text-tertiary text-xs">{t.title}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </motion.section>
    )
}
