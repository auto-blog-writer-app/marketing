"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { fadeIn, viewportConfig } from "@/lib/animations";
import { getSignupUrl } from "@/lib/links";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function FirstPost() {
  const [topic, setTopic] = useState("");
  const didTrackSection = useRef(false);
  const suggestedTopics = [
    "AI SEO strategy for SaaS",
    "Best onboarding metrics to track",
    "How to ship programmatic SEO",
  ];

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const base = getSignupUrl();
    const url = new URL(base);
    if (topic.trim()) {
      url.searchParams.set("topic", topic.trim());
    }

    trackMarketingEvent("marketing_cta_clicked", {
      section: "first_post",
      position: "first_post_input",
      cta_label: "Generate my first post",
      cta_destination: url.toString(),
    });

    window.location.href = url.toString();
  }

  return (
    <motion.section
      className="relative border-t border-border bg-background py-16 sm:py-20"
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      onViewportEnter={() => {
        if (didTrackSection.current) return;
        didTrackSection.current = true;
        trackMarketingEvent("marketing_section_viewed", { section: "first_post" });
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_at_top,_rgba(5,150,105,0.08)_0%,_rgba(37,99,235,0.04)_38%,_transparent_72%)]"
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-border bg-surface-1 p-6 shadow-[0_12px_50px_rgba(15,23,42,0.06)] sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 h-40 w-40 translate-x-1/4 -translate-y-1/4 rounded-full bg-primary/10 blur-3xl"
          />

          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
              <Sparkles className="size-3" />
              Free to try - no credit card needed
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Generate your first blog post in minutes
            </h2>
            <p className="mt-3 text-sm text-text-secondary sm:text-base">
              Enter a topic and launch your first SEO-ready draft instantly.
            </p>

            <form onSubmit={handleSubmit} className="mt-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. best project management tools for startups"
                  className="h-12 w-full rounded-lg border border-border bg-background px-4 text-base text-foreground placeholder:text-text-tertiary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all sm:flex-1 sm:text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground shadow-[0_2px_16px_rgba(5,150,105,0.2)] transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:w-auto sm:text-sm"
                >
                  Generate my first post
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </form>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              {suggestedTopics.map((suggestedTopic) => (
                <button
                  key={suggestedTopic}
                  type="button"
                  onClick={() => {
                    setTopic(suggestedTopic);
                    trackMarketingEvent("marketing_cta_clicked", {
                      section: "first_post",
                      position: "topic_suggestion",
                      cta_label: suggestedTopic,
                      topic: suggestedTopic,
                    });
                  }}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  {suggestedTopic}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
