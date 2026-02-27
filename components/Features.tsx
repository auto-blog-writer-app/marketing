"use client";

import { useRef } from "react";
import {
  Database,
  Code,
  Map,
  Clock,
  AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const devPains = [
  {
    title: "Custom CMS setup",
    description: "Database schemas, headless APIs, and Markdown parsing.",
    icon: Database,
  },
  {
    title: "Metadata wiring",
    description: "Mapping head tags, canonicals, and Open Graph parameters.",
    icon: Code,
  },
  {
    title: "Sitemap maintenance",
    description: "Dynamic XML generation and caching for aggressive crawlers.",
    icon: Map,
  },
  {
    title: "Manual publishing",
    description: "Relying on GitHub commits or CI/CD pipelines just to post.",
    icon: Clock,
  },
  {
    title: "SEO schema errors",
    description: "Writing strict JSON-LD and debugging missing structured data.",
    icon: AlertTriangle,
  },
];

export function Features() {
  const didTrackSection = useRef(false);

  return (
    <section id="features" className="relative py-24 md:py-32 bg-[#0A0A0A] overflow-hidden border-y border-[rgba(255,255,255,0.05)]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.12)_0%,_transparent_60%)] pointer-events-none mix-blend-screen" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,rgba(0,0,0,1),rgba(255,255,255,0))] opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center max-w-6xl mx-auto">

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="max-w-xl"
            onViewportEnter={() => {
              if (didTrackSection.current) return;
              didTrackSection.current = true;
              trackMarketingEvent("marketing_section_viewed", {
                section: "features_pain",
                position: "features_pain",
              });
            }}
          >
            <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-300 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2 bg-red-500"></span>
              </span>
              Developer Pain
            </motion.div>

            <motion.h2 variants={fadeInUp} className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight sm:leading-[1.1]">
              Stop building blog systems <span className="text-primary opacity-90">from scratch.</span>
            </motion.h2>

            <motion.p variants={fadeInUp} className="mt-6 text-lg text-neutral-400 leading-relaxed">
              You are an engineer building a product. You shouldn't be spending sprint cycles wiring up a custom content engine, fighting with edge-case metadata, and maintaining XML sitemaps.
            </motion.p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="relative"
          >
            {/* Connecting line */}
            <div className="absolute left-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-white/20 via-white/10 to-transparent hidden sm:block" />

            <div className="space-y-8 sm:space-y-10">
              {devPains.map((pain, i) => (
                <motion.div key={i} variants={fadeInUp} className="relative flex items-start gap-5 group">
                  <div className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#14141A] group-hover:bg-[#1A1A24] group-hover:border-primary/40 transition-all duration-300 shadow-xl shadow-black/50">
                    <pain.icon className="size-6 text-neutral-400 group-hover:text-primary transition-colors duration-300" />
                  </div>
                  <div className="pt-2">
                    <h3 className="text-lg font-semibold text-neutral-200 group-hover:text-white transition-colors">{pain.title}</h3>
                    <p className="mt-1.5 text-base text-neutral-400 leading-relaxed max-w-sm">{pain.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
