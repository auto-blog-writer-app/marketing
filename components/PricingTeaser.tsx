"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";

import { fadeIn, viewportConfig } from "@/lib/animations";
import { getSignupUrl } from "@/lib/links";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function PricingTeaser() {
    const didTrackSection = useRef(false);

    return (
        <motion.section
            className="bg-background py-16 sm:py-24 border-t border-border"
            variants={fadeIn}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            onViewportEnter={() => {
                if (didTrackSection.current) return;
                didTrackSection.current = true;
                trackMarketingEvent("marketing_section_viewed", { section: "pricing_teaser" });
            }}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto max-w-2xl text-center flex flex-col items-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-emerald-500 mb-6"
                    >
                        <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                        Simple, transparent pricing
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
                    >
                        Starting at <span className="text-primary">$19</span><span className="text-xl text-text-secondary font-medium">/mo</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="mt-4 text-lg text-text-secondary"
                    >
                        Automate your entire SEO pipeline for less than a cup of coffee per week.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                        className="mt-8"
                    >
                        <Link
                            href={getSignupUrl()}
                            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-8 text-base font-semibold text-primary-foreground shadow-sm transition-all hover:bg-(--accent-hover) hover:scale-[1.02] active:scale-[0.98]"
                            onClick={() => {
                                trackMarketingEvent("marketing_cta_clicked", {
                                    section: "pricing_teaser",
                                    position: "pricing_teaser_cta",
                                    cta_label: "Start free trial",
                                    cta_destination: getSignupUrl(),
                                });
                            }}
                        >
                            Start free trial
                            <ArrowRight className="size-4" />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-text-tertiary"
                    >
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-primary" />
                            <span>Cancel anytime</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-primary" />
                            <span>No hidden fees</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle2 className="size-4 text-primary" />
                            <span>3-day free trial, no credit card</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}
