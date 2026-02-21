"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

export function CTA() {
  const signupHref = getSignupUrl();

  return (
    <section className="relative py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="relative rounded-3xl bg-surface-1 border border-border p-12 md:p-20 text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.06)_0%,_transparent_70%)] pointer-events-none" />

          <motion.div
            className="relative z-10 max-w-2xl mx-auto"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-6"
            >
              Rank on Google.{" "}
              <span className="gradient-text">Get cited in AI answers.</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-text-secondary text-lg mb-8">
              Structured content published consistently is the only thing that wins in both channels. Launch your first automated workflow today.
            </motion.p>
            <motion.div variants={fadeInUp}>
              <Button variant="accent" size="lg" asChild>
                <Link
                  href={signupHref}
                  onClick={() => {
                    trackMarketingEvent("marketing_cta_clicked", {
                      section: "final_cta",
                      position: "final_cta",
                      cta_label: "Start winning Google + AI",
                      cta_destination: signupHref,
                    });
                  }}
                >
                  Start winning Google + AI
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
            <motion.p variants={fadeInUp} className="text-text-tertiary text-sm mt-6">
              No credit card required. Cancel anytime.
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
