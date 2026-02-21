"use client"

import { motion } from "framer-motion"
import { fadeIn, viewportConfig } from "@/lib/animations"

const proofBlocks = [
    {
        title: "Reliability by default",
        microCopy:
            "Every post includes validated title length, meta description length, canonical tag, and structured data.",
    },
    {
        title: "Indexing-ready output",
        microCopy:
            "Sitemaps update automatically. Schema passes validation. No manual checklist.",
    },
    {
        title: "Built for technical teams",
        microCopy:
            "Drop-in components or export anywhere. No CMS migration required.",
    },
]

export function SocialProof() {
    return (
        <motion.section
            className="py-16 border-y border-border mt-6"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-4xl text-center mb-10">
                    <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                        Proof grounded in execution quality
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                    {proofBlocks.map((block) => (
                        <div key={block.title} className="rounded-2xl border border-border bg-surface-2 p-6">
                            <h3 className="font-display text-lg font-bold text-foreground mb-2">
                                {block.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-text-secondary">
                                {block.microCopy}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    )
}
