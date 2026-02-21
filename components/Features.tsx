"use client";

import { useRef } from "react";
import {
  Calendar,
  Search,
  Database,
  GitBranch,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const features = [
  {
    title: "Cadence Without Fire Drills",
    description:
      "SEO should not depend on whoever has time this week. Enforced workflows keep publishing predictable, so content ships on schedule even when engineering priorities shift.",
    icon: Calendar,
  },
  {
    title: "Metadata Ships Correctly",
    description:
      "Titles, descriptions, canonicals, and Open Graph fields stay aligned on every post. Critical metadata is validated before content goes live, not after rankings slip.",
    icon: Search,
  },
  {
    title: "Schema You Can Trust",
    description:
      "Structured data is generated and validated automatically, so markup stays consistent, machine-readable, and ready for reliable indexing at scale.",
    icon: Database,
  },
  {
    title: "Publishing Without Regressions",
    description:
      "Ad hoc handoffs create missed steps and silent SEO defects. A controlled publish path keeps formatting clean and technical standards enforced every time.",
    icon: ShieldCheck,
  },
  {
    title: "Compounding Traffic by Design",
    description:
      "One-off pushes create spikes. Systems create momentum. Each publish cycle strengthens topical authority instead of restarting growth from zero.",
    icon: GitBranch,
  },
  {
    title: "Standards Enforced, Not Remembered",
    description:
      "SEO rules should live in your system, not in someone’s checklist. Enforcement replaces reminders, so execution quality does not drift over time.",
    icon: CheckCircle,
  },
];

export function Features() {
  const didTrackSection = useRef(false);

  return (
    <section id="features" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.04)_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="mx-auto max-w-2xl lg:text-center"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          onViewportEnter={() => {
            if (didTrackSection.current) {
              return;
            }
            didTrackSection.current = true;
            trackMarketingEvent("marketing_section_viewed", {
              section: "features",
              position: "features",
            });
          }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            Features
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl text-balance text-foreground"
          >
            SEO breaks in execution. Growth requires a system.
          </motion.h2>

          <motion.p variants={fadeInUp} className="mt-6 text-lg leading-8 text-text-secondary">
            Most SaaS teams do not lose on strategy. They lose on drift. One missed metadata field,
            one broken schema block, or one skipped publish window quietly erodes visibility.
            Manual workflows pass sprint reviews but fail in production. If execution is not enforced,
            traffic does not compound. It stalls.
          </motion.p>
        </motion.div>

        <motion.div
          className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-5xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-14">
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                whileHover={{ y: -3 }}
                className="relative pl-16 pr-3"
              >
                <dt className="text-base/7 font-semibold text-foreground">
                  <div className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-lg bg-primary shadow-sm shadow-primary/20">
                    <feature.icon aria-hidden="true" className="h-5 w-5 text-primary-foreground" />
                  </div>
                  {feature.title}
                </dt>
                <dd className="mt-2 text-base/7 text-text-secondary">{feature.description}</dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>
    </section>
  );
}
