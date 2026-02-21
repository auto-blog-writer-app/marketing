"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Check, TrendingUp, ArrowUp, Settings2, FileText, Rocket } from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

// ── Inline mockup visuals ──────────────────────────────────────────────────

function SetupMockup() {
  const fields = [
    { label: "Schema template", value: "BlogPosting", done: true },
    { label: "Metadata defaults", value: "Applied", done: true },
    { label: "Internal linking", value: "Enforced", done: true },
    { label: "Canonical strategy", value: "Self-ref", done: true },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface-2 shadow-[0_4px_40px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-1 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-3 text-xs font-medium text-text-tertiary">Content Standards</span>
      </div>
      <div className="p-5 space-y-4">
        <div>
          <label className="text-xs font-medium text-text-tertiary uppercase tracking-wide">Brand positioning</label>
          <div className="mt-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground">
            B2B SaaS content platform
          </div>
        </div>
        <div className="space-y-2">
          {fields.map((f) => (
            <div key={f.label} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2.5">
              <span className="text-sm text-text-secondary">{f.label}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-foreground">{f.value}</span>
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary/10">
                  <Check className="h-2.5 w-2.5 text-primary" />
                </span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-start gap-2.5 rounded-lg border border-primary/20 bg-primary/[0.06] px-3 py-2.5">
          <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
          <p className="text-xs text-primary font-medium leading-relaxed">
            All future posts inherit these standards automatically.
          </p>
        </div>
      </div>
    </div>
  );
}

function GenerateMockup() {
  const checks = [
    { label: "Title", detail: "58 / 60 chars" },
    { label: "Meta description", detail: "152 / 160 chars" },
    { label: "Schema", detail: "BlogPosting" },
    { label: "Canonical", detail: "/blog/best-seo-tools…" },
    { label: "Internal links", detail: "3 found" },
    { label: "OG image", detail: "Generated" },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface-2 shadow-[0_4px_40px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-1 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-3 text-xs font-medium text-text-tertiary">Draft Validation</span>
      </div>
      <div className="p-5 space-y-3">
        <div className="rounded-lg border border-border bg-background px-3 py-2.5">
          <p className="text-sm font-medium text-foreground">
            &ldquo;Best SEO Tools for SaaS in 2025&rdquo;
          </p>
        </div>
        <div className="space-y-1.5">
          {checks.map((c) => (
            <div key={c.label} className="flex items-center justify-between py-1.5 border-b border-border/50 last:border-0">
              <div className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-primary" />
                <span className="text-sm text-text-secondary">{c.label}</span>
              </div>
              <span className="text-xs font-medium text-text-tertiary">{c.detail}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-lg bg-primary px-4 py-2.5 mt-1">
          <span className="text-sm font-semibold text-primary-foreground">Ready to publish</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
            <Check className="h-3 w-3 text-white" />
          </span>
        </div>
      </div>
    </div>
  );
}

function RankMockup() {
  const googleRows = [
    { pos: "#1", query: "saas seo tools", delta: "+3" },
    { pos: "#2", query: "automated seo blog", delta: "+8" },
    { pos: "#4", query: "seo automation saas", delta: "+2" },
  ];
  const aiRows = [
    { source: "ChatGPT", count: "14 citations", color: "text-[#10A37F]" },
    { source: "Perplexity", count: "6 citations", color: "text-[#5436DA]" },
  ];

  return (
    <div className="rounded-2xl border border-border bg-surface-2 shadow-[0_4px_40px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-border bg-surface-1 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-400/70" />
        <span className="h-3 w-3 rounded-full bg-green-400/70" />
        <span className="ml-3 text-xs font-medium text-text-tertiary">Rankings + Citations</span>
      </div>
      <div className="p-5 space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">Google Search</span>
          </div>
          <div className="space-y-1.5">
            {googleRows.map((r) => (
              <div key={r.query} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-bold text-primary w-6">{r.pos}</span>
                  <span className="text-sm text-text-secondary">&ldquo;{r.query}&rdquo;</span>
                </div>
                <div className="flex items-center gap-1 text-xs font-medium text-primary">
                  <ArrowUp className="h-3 w-3" />
                  {r.delta}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">AI Citations this week</span>
          </div>
          <div className="space-y-1.5">
            {aiRows.map((r) => (
              <div key={r.source} className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span className={`text-sm font-medium ${r.color}`}>{r.source}</span>
                </div>
                <span className="text-xs text-text-secondary">{r.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-primary/20 bg-primary/[0.06] px-3 py-2.5">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Organic traffic</span>
          </div>
          <span className="text-sm font-bold text-primary">+847% this month</span>
        </div>
      </div>
    </div>
  );
}

// ── Step data ──────────────────────────────────────────────────────────────

const steps = [
  {
    number: "01",
    icon: Settings2,
    tag: "Setup",
    title: "Define your content standards once.",
    description:
      "Set your brand positioning, schema rules, and metadata templates one time. Every post generated from that point inherits the same baseline — no configuration drift, no missed fields.",
    bullets: [
      "Brand voice and content pillars locked in globally",
      "Schema and metadata templates auto-applied per post",
      "Internal linking rules enforced across the board",
    ],
    visual: <SetupMockup />,
    flip: false,
  },
  {
    number: "02",
    icon: FileText,
    tag: "Generate",
    title: "Generate drafts that are validated before you review them.",
    description:
      "Every draft arrives with validated title length, meta description, canonical, schema markup, and internal links already checked. Review content — not technical debt.",
    bullets: [
      "All SEO fields validated against character limits",
      "Schema generated and confirmed machine-readable",
      "Internal links surfaced and inserted automatically",
    ],
    visual: <GenerateMockup />,
    flip: true,
  },
  {
    number: "03",
    icon: Rocket,
    tag: "Rank",
    title: (
      <>
        Publish on schedule.
      </>
    ),
    description:
      "Structured content published consistently wins in both channels. Each publish cycle strengthens topical authority — compounding Google rankings and increasing how often AI systems cite your content.",
    bullets: [
      "Sitemaps and canonicals updated on every publish",
      "AI-citation-ready structured data on every post",
      "Compounding authority with each publish cycle",
    ],
    visual: <RankMockup />,
    flip: false,
  },
] as const;

// ── Component ──────────────────────────────────────────────────────────────

export function HowItWorks() {
  const didTrackSection = useRef(false);

  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,_rgba(5,150,105,0.1)_0%,_transparent_52%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_86%_70%,_rgba(37,99,235,0.08)_0%,_transparent_50%)] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          className="mx-auto max-w-2xl text-center mb-20 md:mb-28"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          onViewportEnter={() => {
            if (didTrackSection.current) return;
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
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl tracking-tight text-foreground"
          >
            Three steps from setup to ranking.
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-text-secondary text-base md:text-lg">
            Define standards once, generate validated drafts, and publish on a cadence that compounds — on Google and in AI answers.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <div className="mx-auto max-w-6xl space-y-24 md:space-y-32">
          {steps.map((step) => (
            <motion.div
              key={step.number}
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center"
            >
              {/* Content — conditionally flipped */}
              <motion.div
                variants={fadeInUp}
                className={step.flip ? "lg:order-last" : ""}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span
                    className="font-display text-7xl font-bold leading-none text-foreground/[0.06] select-none"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
                      <step.icon className="h-3 w-3" />
                      {step.tag}
                    </span>
                  </div>
                </div>

                <h3 className="font-display text-2xl font-bold sm:text-3xl tracking-tight text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
                  {step.description}
                </p>

                <ul className="space-y-2.5">
                  {step.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" />
                      </span>
                      <span className="text-sm text-text-secondary">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Visual */}
              <motion.div
                variants={fadeInUp}
                className={step.flip ? "lg:order-first" : ""}
              >
                {step.visual}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
