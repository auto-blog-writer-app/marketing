"use client";

import { useRef } from "react";
import {
  Wand2,
  Calendar,
  Search,
  BarChart3,
  Layers,
  Lightbulb,
  Component,
  Database,
  Compass,
} from "lucide-react";
import { motion } from "framer-motion";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const features = [
  {
    title: "AI Blog Generation",
    description:
      "Turn a topic into a structured, publish-ready post tailored to your product and audience.",
    icon: Wand2,
  },
  {
    title: "Automatic Metadata + SEO",
    description:
      "Generate titles, descriptions, Open Graph fields, and sitemap-ready metadata with SDK helpers.",
    icon: Search,
  },
  {
    title: "React Blog Components",
    description:
      "Render posts with `BlogPost`, `BlogPostList`, and related components in your existing Next.js UI.",
    icon: Component,
  },
  {
    title: "Google Analytics Integration",
    description:
      "Connect GA to monitor content performance and identify posts that drive qualified traffic.",
    icon: BarChart3,
  },
  {
    title: "Programmatic SEO Workflows",
    description:
      "Generate ideas, drafts, and images in bulk, then schedule a consistent publishing cadence.",
    icon: Calendar,
  },
  {
    title: "Multi-Workspace Collaboration",
    description:
      "Run multiple products or client blogs with isolated workspaces and team-friendly controls.",
    icon: Layers,
  },
  {
    title: "Keyword + Competitor Research",
    description:
      "Discover search opportunities, validate topics, and prioritize ideas with strategic intent.",
    icon: Compass,
  },
  {
    title: "Workspace Context Ingestion",
    description:
      "Pull context from your site and docs so generation aligns with your positioning and terminology.",
    icon: Lightbulb,
  },
  {
    title: "Managed Headless Content Layer",
    description:
      "Use Autoblogwriter as your blog CMS layer without building a custom backend or maintaining a separate CMS.",
    icon: Database,
  },
];

export function Features() {
  const didTrackSection = useRef(false);

  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.04)_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="mx-auto max-w-[58rem] text-center mb-16"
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
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-4 max-w-3xl mx-auto"
          >
            One SDK for research, generation, SEO, and publishing.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl mx-auto">
            Autoblogwriter gives dev teams a full content workflow without moving off
            their existing stack.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className="group rounded-2xl border border-border bg-surface-2 p-6 transition-all duration-200 hover:border-border-hover hover:glow-accent"
            >
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted mb-4">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
