"use client"

import Link from "next/link"
import { Check } from "lucide-react"
import { motion } from "framer-motion"

import { Button } from "@/components/ui/button"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"

const tiers = [
    {
        name: "Starter",
        price: "$29",
        description: "For side projects and personal blogs.",
        features: [
            "5 AI Articles / month",
            "Basic SEO Optimization",
            "Manual Publishing",
            "1 Workspace",
        ],
        cta: "Start Free Trial",
        featured: false,
    },
    {
        name: "Pro",
        price: "$79",
        description: "For teams shipping content weekly.",
        features: [
            "25 AI Articles / month",
            "Advanced SEO & Keywords",
            "Auto-Scheduling",
            "Analytics Dashboard",
            "3 Workspaces",
        ],
        cta: "Start Free Trial",
        featured: true,
    },
    {
        name: "Agency",
        price: "$199",
        description: "For agencies managing multiple blogs.",
        features: [
            "100 AI Articles / month",
            "White-label Reports",
            "Priority Support",
            "API Access",
            "Unlimited Workspaces",
        ],
        cta: "Contact Sales",
        featured: false,
        href: "/contact",
    },
]

export function Pricing() {
    return (
        <section id="pricing" className="relative py-24 md:py-32">
            <div className="container mx-auto px-4 md:px-6">
                <motion.div
                    className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-16"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    <motion.p variants={fadeInUp} className="text-sm font-medium text-primary tracking-wide uppercase">
                        Pricing
                    </motion.p>
                    <motion.h2
                        variants={fadeInUp}
                        className="font-display text-3xl font-bold sm:text-4xl md:text-5xl"
                    >
                        Start free. Scale when you&apos;re ready.
                    </motion.h2>
                    <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl">
                        Every plan includes the full AI engine and a 14-day free trial. No credit card required.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start max-w-5xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportConfig}
                >
                    {tiers.map((tier) => (
                        <motion.div
                            key={tier.name}
                            variants={fadeInUp}
                            whileHover={{ y: -4 }}
                            className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-200 ${tier.featured
                                    ? "border-[var(--border-accent)] bg-surface-2 glow-accent scale-[1.02] z-10"
                                    : "border-border bg-surface-2 hover:border-border-hover"
                                }`}
                        >
                            {tier.featured && (
                                <div className="absolute -top-3.5 left-0 right-0 mx-auto w-fit rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                                    Most Popular
                                </div>
                            )}
                            <div className="mb-6">
                                <h3 className="font-display text-lg font-bold mb-2">{tier.name}</h3>
                                <div className="flex items-baseline gap-1 mb-2">
                                    <span className="font-display text-4xl font-bold">{tier.price}</span>
                                    <span className="text-text-secondary text-sm">/month</span>
                                </div>
                                <p className="text-text-secondary text-sm">{tier.description}</p>
                            </div>
                            <ul className="space-y-3 mb-8 flex-1">
                                {tier.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2.5 text-sm text-text-secondary">
                                        <Check className="h-4 w-4 text-primary shrink-0" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <Button
                                variant={tier.featured ? "accent" : "outline"}
                                className="w-full"
                                asChild
                            >
                                <Link href={tier.href || "/pricing"}>{tier.cta}</Link>
                            </Button>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}
