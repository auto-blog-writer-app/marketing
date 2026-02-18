"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, CalendarClock, Component, Database, SearchCheck, Terminal } from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const steps = [
  {
    number: "01",
    label: "Setup",
    title: "Connect your workspace and source context",
    description:
      "Install the SDK, connect your workspace, and use the Content Assistant to pull context from your site, docs, or deep competitor research — so every post starts from your actual positioning.",
    icon: Terminal,
    checks: [
      "Install SDK in your Next.js app",
      "Set workspace context and audience",
      "Run Content Assistant to extract context from URLs, docs, or competitor research",
    ],
    flow: {
      input: "Product docs, audience notes, topic goals",
      action: "Content Assistant extraction + workspace configuration",
      output: "Brand-aligned generation baseline",
    },
  },
  {
    number: "02",
    label: "Production",
    title: "Generate ideas, drafts, and metadata",
    description:
      "Run keyword and competitor-informed idea generation, create drafts in bulk, and prepare metadata for each post automatically.",
    icon: BrainCircuit,
    checks: [
      "Idea generation from keyword opportunities",
      "AI drafts with metadata and structure",
      "Optional batch generation for programmatic SEO",
    ],
    flow: {
      input: "Seed keywords + competitor topics",
      action: "AI idea, draft, and metadata generation",
      output: "Review-ready content queue",
    },
  },
  {
    number: "03",
    label: "Publish",
    title: "Schedule and render in your app",
    description:
      "Autoblogwriter serves as the managed CMS layer while your Next.js frontend renders posts using the `AutoBlogPost` and `AutoBlogPostList` server components on your own domain.",
    icon: CalendarClock,
    checks: [
      "Auto-scheduler controls publishing cadence",
      "`AutoBlogPost` server component renders posts in Next.js",
      "Metadata and publishing stay synchronized",
    ],
    flow: {
      input: "Approved draft queue",
      action: "Scheduled publish + component rendering",
      output: "Live blog on your app with compounding output",
    },
  },
] as const;

const outcomeItems = [
  {
    icon: Database,
    title: "Managed CMS Layer",
    text: "Autoblogwriter manages content operations and metadata lifecycle.",
  },
  {
    icon: Component,
    title: "Native Next.js Rendering",
    text: "Your app stays in control of design and frontend behavior.",
  },
  {
    icon: SearchCheck,
    title: "SEO-Ready Publishing",
    text: "Each post ships with metadata and a repeatable publishing workflow.",
  },
] as const;

export function HowItWorks() {
  const didTrackSection = useRef(false);

  return (
    <section id="how-it-works" className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(5,150,105,0.07)_0%,_transparent_60%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="mx-auto max-w-[64rem] text-center mb-12"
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
              section: "how_it_works",
              position: "how_it_works",
            });
          }}
        >
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            How It Works
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-3 max-w-4xl mx-auto"
          >
            A three-stage publishing pipeline for teams that ship in Next.js.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-secondary text-base md:text-lg max-w-3xl mx-auto">
            Run the Content Assistant once to source context, generate on-brand drafts at scale,
            and publish through a managed CMS layer — your Next.js frontend stays entirely in your codebase.
          </motion.p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          <motion.aside
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
            viewport={viewportConfig}
          >
            <div className="lg:sticky lg:top-24 rounded-2xl border border-border bg-surface-2 p-5 md:p-6 glow-accent">
              <p className="text-xs font-mono text-primary tracking-wide">Outcome</p>
              <h3 className="font-display text-xl md:text-2xl font-bold mt-2 mb-4">What this gives you</h3>
              <div className="space-y-3">
                {outcomeItems.map((item) => (
                  <div key={item.title} className="rounded-xl border border-border bg-background p-3.5">
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <item.icon className="h-4 w-4 text-primary" />
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.aside>

          <motion.div
            className="lg:col-span-8 relative"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div className="hidden md:block absolute left-[1.05rem] top-6 bottom-6 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

            <div className="space-y-4">
              {steps.map((step) => (
                <motion.article
                  key={step.number}
                  variants={fadeInUp}
                  className="relative rounded-2xl border border-border bg-surface-2 p-5 md:p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-accent-muted text-primary text-xs font-mono">
                      {step.number}
                    </span>
                    <span className="text-xs font-semibold tracking-wide uppercase text-text-tertiary">
                      {step.label}
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <div className="inline-flex items-center justify-center h-9 w-9 rounded-xl bg-accent-muted mb-2.5">
                        <step.icon className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-display text-lg md:text-xl font-bold mb-2">{step.title}</h3>
                      <p className="text-sm text-text-secondary leading-relaxed mb-3">{step.description}</p>

                      <ul className="space-y-1.5">
                        {step.checks.map((check) => (
                          <li key={check} className="text-sm text-text-secondary flex items-start gap-2.5">
                            <span className="mt-[0.45rem] h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-border bg-background p-3.5 md:p-4">
                      <p className="text-xs font-mono text-text-tertiary mb-2">FLOW</p>
                      <div className="space-y-2">
                        <p className="text-xs text-text-tertiary uppercase tracking-wide">Input</p>
                        <p className="text-sm text-text-secondary leading-relaxed">{step.flow.input}</p>
                        <div className="h-px bg-border" />
                        <p className="text-xs text-text-tertiary uppercase tracking-wide">Action</p>
                        <p className="text-sm text-text-secondary leading-relaxed">{step.flow.action}</p>
                        <div className="h-px bg-border" />
                        <p className="text-xs text-primary uppercase tracking-wide">Output</p>
                        <p className="text-sm text-foreground leading-relaxed">{step.flow.output}</p>
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
