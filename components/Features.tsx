"use client"

import {
    Wand2,
    Calendar,
    Search,
    BarChart3,
    Layers,
    Lightbulb,
    Component,
} from "lucide-react"
import { motion } from "framer-motion"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"

const features = [
    {
        title: "AI Blog Generation",
        description:
            "Turns a topic into a publish-ready, long-form post — structured, sourced, and written for your audience.",
        icon: Wand2,
        size: "large" as const,
    },
    {
        title: "Idea Generator",
        description:
            "Discover high-impact topics your audience is searching for. AI-powered brainstorming based on your niche.",
        icon: Lightbulb,
        size: "small" as const,
    },
    {
        title: "Auto-Scheduler",
        description:
            "Pick a cadence and forget about it. Posts generate and publish on your schedule.",
        icon: Calendar,
        size: "small" as const,
    },
    {
        title: "SEO Helpers",
        description:
            "Automatic meta tags, sitemaps, structured data, and keyword optimization out of the box.",
        icon: Search,
        size: "small" as const,
    },
    {
        title: "Analytics Dashboard",
        description:
            "See which posts drive traffic and where your readers come from.",
        icon: BarChart3,
        size: "small" as const,
    },
    {
        title: "React Components",
        description:
            "Drop-in BlogPostList and BlogPost components. Themeable, accessible, and server-rendered.",
        icon: Component,
        size: "wide" as const,
    },
    {
        title: "Multi-Workspace",
        description:
            "Manage multiple blogs or clients from a single dashboard. Invite team members with granular permissions.",
        icon: Layers,
        size: "wide" as const,
    },
]

export function Features() {
    return (
        <section id="features" className="relative py-24 md:py-32">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.04)_0%,_transparent_70%)] pointer-events-none" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    className="mx-auto max-w-[58rem] text-center mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                        Features
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-4"
                    >
                        One SDK. A complete content engine.
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl mx-auto">
                        Idea generation, AI writing, SEO optimization, and auto-scheduling — all through a TypeScript SDK that drops into your existing stack.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    {features.map((feature) => {
                        const gridClass =
                            feature.size === "large"
                                ? "sm:col-span-2 sm:row-span-2"
                                : feature.size === "wide"
                                    ? "sm:col-span-2"
                                    : ""

                        return (
                            <motion.div
                                key={feature.title}
                                variants={fadeInUp}
                                whileHover={{ y: -4 }}
                                className={`group rounded-2xl border border-border bg-surface-2 p-6 transition-all duration-200 hover:border-border-hover hover:glow-accent ${gridClass} ${feature.size === "large" ? "flex flex-col justify-between" : ""
                                    }`}
                            >
                                <div>
                                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted mb-4">
                                        <feature.icon className="h-5 w-5 text-primary" />
                                    </div>
                                    <h3 className="font-display text-lg font-bold mb-2">
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-text-secondary leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        )
                    })}
                </motion.div>
            </div>
        </section>
    )
}
