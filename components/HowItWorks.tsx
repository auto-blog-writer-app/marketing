"use client"

import { motion } from "framer-motion"
import { Terminal, Settings, TrendingUp } from "lucide-react"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"

const steps = [
    {
        number: "01",
        title: "Install the SDK",
        description: "Add the React components and helpers to your Next.js project with a single command.",
        icon: Terminal,
        visual: (
            <div className="rounded-xl code-block border border-black/10 p-4 font-mono text-sm">
                <span className="syntax-comment">$ </span>
                <span className="syntax-keyword">npm install</span>
                <span className="syntax-function"> @autoblogwriter/sdk</span>
            </div>
        ),
    },
    {
        number: "02",
        title: "Configure your content",
        description: "Use the Idea Generator to find high-impact topics, then set your auto-scheduler to keep posts flowing.",
        icon: Settings,
        visual: (
            <div className="rounded-xl bg-surface-1 border border-border p-4 text-sm space-y-2">
                <div className="flex items-center justify-between">
                    <span className="text-text-secondary">Topics</span>
                    <span className="text-primary font-mono text-xs">3 queued</span>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {["nextjs seo", "react perf", "typescript tips"].map((k) => (
                        <span key={k} className="px-2 py-0.5 rounded-md bg-accent-muted text-primary text-xs font-mono">
                            {k}
                        </span>
                    ))}
                </div>
                <div className="flex items-center justify-between pt-1">
                    <span className="text-text-secondary">Auto-Schedule</span>
                    <span className="text-foreground text-xs">Weekly, Mon 9am</span>
                </div>
            </div>
        ),
    },
    {
        number: "03",
        title: "Watch traffic grow",
        description: "SEO-optimized posts publish on schedule. Drop in the React components and your blog is live.",
        icon: TrendingUp,
        visual: (
            <div className="rounded-xl bg-surface-1 border border-border p-4">
                <div className="flex items-end gap-1 h-16">
                    {[20, 28, 25, 35, 42, 38, 55, 62, 58, 72, 80, 95].map((h, i) => (
                        <div
                            key={i}
                            className="flex-1 rounded-sm bg-primary/20"
                            style={{ height: `${h}%` }}
                        >
                            <div
                                className="w-full rounded-sm bg-primary"
                                style={{ height: `${Math.min(100, h + 10)}%` }}
                            />
                        </div>
                    ))}
                </div>
                <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-text-tertiary">Jan</span>
                    <span className="text-xs text-primary font-medium">+340% traffic</span>
                    <span className="text-xs text-text-tertiary">Dec</span>
                </div>
            </div>
        ),
    },
]

export function HowItWorks() {
    return (
        <section id="how-it-works" className="relative py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    className="mx-auto max-w-[58rem] text-center mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                        How It Works
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-4"
                    >
                        Live in five minutes
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl mx-auto">
                        From npm install to published posts — three steps, no backend required.
                    </motion.p>
                </motion.div>

                {/* Desktop: horizontal cards with dashed line between */}
                <motion.div
                    className="hidden md:grid grid-cols-3 gap-6 relative"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    {/* Connecting dashed line */}
                    <div className="absolute top-12 left-[20%] right-[20%] h-px border-t border-dashed border-primary/20 pointer-events-none" />

                    {steps.map((step) => (
                        <motion.div
                            key={step.number}
                            variants={fadeInUp}
                            className="relative rounded-2xl border border-border bg-surface-2 p-6 text-center"
                        >
                            <div className="inline-flex items-center justify-center h-12 w-12 rounded-2xl bg-accent-muted mb-5 relative z-10">
                                <step.icon className="h-6 w-6 text-primary" />
                            </div>
                            <span className="block text-xs font-mono text-text-tertiary mb-2">{step.number}</span>
                            <h3 className="font-display text-lg font-bold mb-2">{step.title}</h3>
                            <p className="text-text-secondary text-sm mb-5 leading-relaxed">{step.description}</p>
                            {step.visual}
                        </motion.div>
                    ))}
                </motion.div>

                {/* Mobile: vertical stack */}
                <motion.div
                    className="md:hidden space-y-6"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    {steps.map((step) => (
                        <motion.div
                            key={step.number}
                            variants={fadeInUp}
                            className="rounded-2xl border border-border bg-surface-2 p-6"
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted">
                                    <step.icon className="h-5 w-5 text-primary" />
                                </div>
                                <span className="text-xs font-mono text-text-tertiary">{step.number}</span>
                            </div>
                            <h3 className="font-display text-lg font-bold mb-2">{step.title}</h3>
                            <p className="text-text-secondary text-sm mb-4 leading-relaxed">{step.description}</p>
                            {step.visual}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
