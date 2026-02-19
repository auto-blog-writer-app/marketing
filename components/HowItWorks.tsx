"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BrainCircuit, CalendarClock, Sparkles, Terminal } from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const steps = [
  {
    id: "setup",
    number: "01",
    label: "Setup",
    title: "Set context once",
    description:
      "Connect your workspace and pull product context from your site or docs.",
    icon: Terminal,
    bullets: ["Install SDK", "Add brand + audience context"],
    outcome: "Clear brand baseline for every draft.",
  },
  {
    id: "generate",
    number: "02",
    label: "Generate",
    title: "Create ideas and drafts",
    description:
      "Generate keyword-aware blog ideas and on-brand drafts in minutes.",
    icon: BrainCircuit,
    bullets: ["Idea generation from target topics", "Draft + metadata creation"],
    outcome: "Review-ready content queue.",
  },
  {
    id: "publish",
    number: "03",
    label: "Publish",
    title: "Ship on your domain",
    description:
      "Schedule posts and render them with Next.js components in your app.",
    icon: CalendarClock,
    bullets: ["Set publishing cadence", "Render with AutoBlog components"],
    outcome: "Live posts shipped on your domain.",
  },
] as const;

const outcomeItems = ["Managed CMS operations", "Native Next.js rendering", "Repeatable SEO-ready publishing"] as const;

export function HowItWorks() {
  const didTrackSection = useRef(false);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = steps[activeStepIndex];

  const handleStepChange = (index: number) => {
    setActiveStepIndex(index);
    const step = steps[index];
    trackMarketingEvent("marketing_how_it_works_step_clicked", {
      step_number: step.number,
      step_label: step.label,
      step_title: step.title,
    });
  };

  const handleStepKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleStepChange(index);
      return;
    }

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      handleStepChange((index + 1) % steps.length);
      return;
    }

    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      handleStepChange((index - 1 + steps.length) % steps.length);
      return;
    }

    if (event.key === "Home") {
      event.preventDefault();
      handleStepChange(0);
      return;
    }

    if (event.key === "End") {
      event.preventDefault();
      handleStepChange(steps.length - 1);
    }
  };

  return (
    <section id="how-it-works" className="relative py-24 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,_rgba(5,150,105,0.14)_0%,_transparent_52%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_86%_70%,_rgba(37,99,235,0.12)_0%,_transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="mx-auto max-w-[64rem] text-center mb-10 md:mb-14"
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
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-3 max-w-4xl mx-auto tracking-tight"
          >
            Go from context to published posts in 3 steps.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-text-secondary text-base md:text-lg max-w-3xl mx-auto">
            Set your context once, generate drafts fast, and publish in your Next.js app.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative rounded-[1.75rem] border border-border bg-surface-2/95 backdrop-blur-sm p-4 md:p-6 lg:p-8 shadow-[0_30px_80px_-45px_rgba(5,150,105,0.45)]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.4, 0.25, 1] }}
          viewport={viewportConfig}
        >
          <div className="pointer-events-none absolute -inset-px rounded-[1.75rem] border border-primary/10" />

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div
                role="tablist"
                aria-label="How it works steps"
                className="rounded-2xl border border-border bg-background/70 p-2.5 md:p-3"
              >
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-1">
                  {steps.map((step, index) => {
                    const isActive = index === activeStepIndex;
                    return (
                      <motion.button
                        key={step.id}
                        type="button"
                        role="tab"
                        id={`how-it-works-tab-${step.id}`}
                        aria-selected={isActive}
                        aria-controls={`how-it-works-panel-${step.id}`}
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => handleStepChange(index)}
                        onKeyDown={(event) => handleStepKeyDown(event, index)}
                        whileHover={{ y: -2 }}
                        className={`relative cursor-pointer overflow-hidden rounded-xl border p-3.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 ${
                          isActive
                            ? "border-primary/35 bg-primary/10 text-foreground"
                            : "border-border bg-surface-2 text-text-secondary hover:border-border-hover hover:text-foreground"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute right-3 top-2 font-display text-3xl leading-none transition-opacity ${
                            isActive ? "text-primary/25 opacity-100" : "text-text-tertiary/25 opacity-70"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`mb-2 inline-flex h-1.5 w-7 rounded-full transition-colors ${
                            isActive ? "bg-primary" : "bg-border"
                          }`}
                          aria-hidden="true"
                        />
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] mb-1">{step.label}</p>
                        <p className={`text-sm font-medium max-w-[16ch] ${isActive ? "text-foreground" : "text-text-secondary"}`}>
                          {step.title}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>

            <motion.div
              className="lg:col-span-8 relative"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <AnimatePresence mode="wait">
                <motion.article
                  key={activeStep.id}
                  role="tabpanel"
                  id={`how-it-works-panel-${activeStep.id}`}
                  aria-labelledby={`how-it-works-tab-${activeStep.id}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24, ease: [0.25, 0.4, 0.25, 1] }}
                  className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-surface-2 via-surface-2 to-emerald-50/40 p-5 md:p-7"
                >
                  <div className="absolute right-4 top-4 hidden sm:block">
                    <span className="font-display text-6xl leading-none tracking-tight text-primary/15">
                      {activeStep.number}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-accent-muted border border-primary/20">
                        <activeStep.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">
                          Stage {activeStep.number}
                        </p>
                        <p className="text-sm font-medium text-text-secondary">{activeStep.label}</p>
                      </div>
                    </div>

                    <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2 max-w-[18ch]">
                      {activeStep.title}
                    </h3>
                    <p className="text-base text-text-secondary leading-relaxed max-w-[58ch] mb-5">
                      {activeStep.description}
                    </p>

                    <div className="grid gap-2.5 sm:grid-cols-2 mb-5">
                      {activeStep.bullets.map((bullet) => (
                        <div key={bullet} className="rounded-xl border border-border bg-background/75 px-3.5 py-2.5">
                          <p className="text-sm text-text-secondary">{bullet}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-primary/20 bg-primary/[0.07] px-4 py-3">
                      <p className="text-xs font-mono text-primary uppercase tracking-wide mb-1">Result</p>
                      <p className="text-sm text-foreground">{activeStep.outcome}</p>
                    </div>
                  </div>
                </motion.article>
              </AnimatePresence>

              <motion.aside
                variants={fadeInUp}
                className="mt-4 rounded-2xl border border-border bg-background/80 p-4 md:p-5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <p className="text-sm font-semibold text-foreground">What you get</p>
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {outcomeItems.map((item) => (
                    <div key={item} className="rounded-lg border border-border bg-surface-2 px-3 py-2.5">
                      <p className="text-xs text-text-secondary">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-primary">
                  <span>Publish loop that compounds</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </motion.aside>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
