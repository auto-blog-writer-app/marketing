"use client"

import { motion } from "framer-motion"
import { fadeIn, viewportConfig } from "@/lib/animations"

const stats = [
    { value: "500+", label: "Developers in beta" },
    { value: "12k", label: "Posts generated" },
    { value: "4.9/5", label: "Developer satisfaction" },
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
                <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center">
                            <span className="block font-display text-3xl font-bold text-foreground">
                                {stat.value}
                            </span>
                            <span className="text-sm text-text-tertiary">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </motion.section>
    )
}
