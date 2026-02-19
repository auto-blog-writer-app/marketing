"use client";

import { useRef } from "react";
import {
  Wand2,
  Calendar,
  Search,
  BarChart3,
  Layers,
  Component,
  Database,
  Brain,
  ImagePlus,
  SlidersHorizontal,
} from "lucide-react";
import { motion } from "framer-motion";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const heroFeature = {
  title: "Content Assistant",
  description:
    "Build a structured workspace context from your own URLs and documents, then run deep competitor and keyword research - all before a word is generated. The Source tab extracts product language from any URL or doc; the Research tab maps keyword opportunities, content angles, and competitor gaps.",
  shortDescription:
    "Pull context from your site, docs, or competitors - then run deep keyword and competitive research to prioritize exactly what to write next.",
  icon: Brain,
  badge: "New",
};

const features = [
  {
    title: "AI Blog Generation",
    description:
      "Turn a topic into a structured, publish-ready post calibrated to your product positioning and target audience - not a generic AI draft.",
    icon: Wand2,
  },
  {
    title: "Automatic Metadata + SEO",
    description:
      "Generate titles, descriptions, Open Graph fields, JSON-LD structured data, and sitemap-ready metadata automatically with SDK helpers.",
    icon: Search,
  },
  {
    title: "React Blog Components",
    description:
      "Render posts with `AutoBlogPost` and `AutoBlogPostList` server components in your existing Next.js app - no custom CMS frontend needed.",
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
    title: "Managed Headless Content Layer",
    description:
      "Use Autoblogwriter as your blog CMS layer without building a custom backend or maintaining a separate CMS.",
    icon: Database,
  },
  {
    title: "AI Image Generation",
    description:
      "Generate featured images and in-post visuals automatically for every post, or plug in your own asset pipeline.",
    icon: ImagePlus,
  },
  {
    title: "Brand Voice Controls",
    description:
      "Set tone, style guides, and off-limits language at the workspace level so every draft sounds like your team wrote it.",
    icon: SlidersHorizontal,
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
            From research to published post - without leaving your stack.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-secondary text-lg max-w-2xl mx-auto">
            Autoblogwriter gives dev teams a complete content pipeline: source context, generate
            on-brand drafts, and publish through a managed CMS layer in your existing Next.js app.
          </motion.p>
        </motion.div>

        <motion.div
          className="flex flex-col gap-4"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {/* Content Assistant - hero card */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -3 }}
            className="group relative rounded-2xl border border-primary/30 bg-surface-2 p-6 md:p-8 transition-all duration-200 hover:border-primary/50 glow-accent-strong overflow-hidden"
          >
            {/* Subtle accent background strip */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(5,150,105,0.07)_0%,_transparent_60%)] pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-6">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-accent-muted border border-primary/20">
                    <heroFeature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs font-semibold text-primary tracking-wide">
                    {heroFeature.badge}
                  </span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">{heroFeature.title}</h3>
                <p className="text-base text-text-secondary leading-relaxed max-w-3xl">
                  {heroFeature.description}
                </p>
              </div>

              {/* Feature callouts */}
              <div className="md:w-72 shrink-0 grid grid-cols-1 gap-2.5">
                <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                  <p className="text-xs font-mono text-primary mb-1">Source tab</p>
                  <p className="text-sm text-text-secondary">Extract product language from any URL or document</p>
                </div>
                <div className="rounded-xl border border-border bg-background/60 px-4 py-3">
                  <p className="text-xs font-mono text-primary mb-1">Research tab</p>
                  <p className="text-sm text-text-secondary">Map keyword opportunities, content angles, and competitor gaps</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Remaining feature cards - 2/3-column grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
