"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

import { fadeIn, viewportConfig } from "@/lib/animations";
import { getSignupUrl } from "@/lib/links";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function FirstPost() {
  const [topic, setTopic] = useState("");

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
      className="border-y border-border bg-surface-1 py-16 mt-6"
      variants={fadeIn}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent-muted px-3 py-1 text-xs font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
            <Sparkles className="size-3" />
            Free to try — no credit card needed
          </div>

          <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Generate your first blog post now
          </h2>
          <p className="mt-3 text-sm text-text-secondary sm:text-base">
            Type a topic or keyword and we&apos;ll get you started.
          </p>

          <form onSubmit={handleSubmit} className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g. &ldquo;best project management tools for startups&rdquo;"
                className="h-12 w-full sm:w-2/3 rounded-lg border border-border bg-surface-2 px-4 text-base text-foreground placeholder:text-text-tertiary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all sm:h-11 sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground shadow-[0_2px_16px_rgba(5,150,105,0.2)] transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:h-11 sm:w-auto sm:text-sm"
              >
                Generate my first post
                <ArrowRight className="size-4" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </motion.section>
  );
}
