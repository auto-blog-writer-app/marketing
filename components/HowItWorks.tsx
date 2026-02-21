"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, BrainCircuit, CalendarClock, Sparkles, Terminal } from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const setupBullets = [
  "Define positioning baseline once",
  "Set metadata and schema defaults",
  "Apply standards across every post",
] as const;

const generateBullets = [
  "Generate drafts with required fields",
  "Validate SEO output before publish",
] as const;

const outcomeItems = [
  "Managed CMS operations",
  "Native Next.js rendering",
  "Repeatable SEO-ready publishing",
] as const;

const codeLines = [
  { line: '<span class="syntax-comment">// app/blog/[slug]/page.tsx</span>' },
  { line: '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">,</span> <span class="syntax-function">generatePostMetadata</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/next"</span><span class="syntax-punctuation">;</span>' },
  { line: '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">BlogPost</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/react"</span><span class="syntax-punctuation">;</span>' },
  { line: "" },
  { line: '<span class="syntax-keyword">const</span> <span class="syntax-function">post</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">(</span><span class="syntax-string">slug</span><span class="syntax-punctuation">);</span>' },
  { line: '<span class="syntax-keyword">const</span> <span class="syntax-function">metadata</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">generatePostMetadata</span><span class="syntax-punctuation">(</span><span class="syntax-string">slug</span><span class="syntax-punctuation">);</span>' },
  { line: '<span class="syntax-keyword">return</span> <span class="syntax-punctuation">&lt;</span><span class="syntax-type">BlogPost</span> <span class="syntax-function">post</span><span class="syntax-punctuation">={</span><span class="syntax-function">post</span><span class="syntax-punctuation">}</span> <span class="syntax-punctuation">/&gt;;</span>' },
] as const;

export function HowItWorks() {
  const didTrackSection = useRef(false);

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
            Define standards once, enforce them on every draft, and ship reliably from your Next.js stack.
          </motion.p>
        </motion.div>

        <motion.div
          className="mx-auto max-w-7xl"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
            <motion.article
              variants={fadeInUp}
              className="relative lg:row-span-2"
            >
              <div className="absolute inset-px rounded-2xl bg-surface-2 lg:rounded-l-[2rem]" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.xl)+1px)] border border-border lg:rounded-l-[calc(2rem+1px)]">
                <div className="px-8 pb-3 pt-8 sm:px-10 sm:pb-0 sm:pt-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted mb-3">
                    <Terminal className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">Stage 01</p>
                  <p className="mt-2 text-xl font-semibold tracking-tight text-foreground max-lg:text-center">
                    Define your baseline once
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-text-secondary max-lg:text-center">
                    Set positioning, metadata, and schema rules once. Every future post inherits the
                    same operational standards.
                  </p>
                </div>
                <div className="relative min-h-[20rem] w-full grow px-8 pb-8 pt-6 sm:px-10">
                  <div className="h-full rounded-2xl border border-border bg-background/70 p-4">
                    <div className="space-y-2.5">
                      {setupBullets.map((bullet, i) => (
                        <div key={bullet} className="flex items-center gap-2.5 rounded-lg border border-border bg-surface-2 px-3 py-2.5">
                          <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10 text-[11px] font-semibold text-primary">
                            {i + 1}
                          </span>
                          <p className="text-sm text-text-secondary">{bullet}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-lg border border-primary/20 bg-primary/[0.07] px-3 py-2.5">
                      <p className="text-xs text-primary font-medium">Result: one baseline enforced across all content</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-2xl shadow outline outline-1 outline-black/5 lg:rounded-l-[2rem]" />
            </motion.article>

            <motion.article variants={fadeInUp} className="relative max-lg:row-start-1">
              <div className="absolute inset-px rounded-2xl bg-surface-2 max-lg:rounded-t-[2rem]" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.xl)+1px)] border border-border max-lg:rounded-t-[calc(2rem+1px)]">
                <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted mb-3">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">Stage 02</p>
                  <p className="mt-2 text-lg font-medium tracking-tight text-foreground max-lg:text-center">
                    Generate with structure enforced
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-text-secondary max-lg:text-center">
                    Draft generation runs against required SEO rules so output is consistent and publish-ready.
                  </p>
                </div>
                <div className="flex flex-1 items-center px-8 pb-8 pt-6 sm:px-10">
                  <div className="w-full space-y-2">
                    {generateBullets.map((bullet) => (
                      <div key={bullet} className="rounded-lg border border-border bg-background/70 px-3 py-2.5">
                        <p className="text-sm text-text-secondary">{bullet}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-2xl shadow outline outline-1 outline-black/5 max-lg:rounded-t-[2rem]" />
            </motion.article>

            <motion.article
              variants={fadeInUp}
              className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2"
            >
              <div className="absolute inset-px rounded-2xl bg-surface-2" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.xl)+1px)] border border-border">
                <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted mb-3">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <p className="mt-2 text-lg font-medium tracking-tight text-foreground max-lg:text-center">What you get</p>
                  <p className="mt-2 max-w-lg text-sm/6 text-text-secondary max-lg:text-center">
                    Managed operations for consistent publishing and dependable SEO execution.
                  </p>
                </div>
                <div className="flex flex-1 flex-col justify-end px-8 pb-8 pt-4 sm:px-10">
                  <div className="grid gap-2">
                    {outcomeItems.map((item) => (
                      <div key={item} className="rounded-lg border border-border bg-background/70 px-3 py-2.5">
                        <p className="text-xs text-text-secondary">{item}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs font-medium text-primary">
                    <span>Publish loop that compounds</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-2xl shadow outline outline-1 outline-black/5" />
            </motion.article>

            <motion.article variants={fadeInUp} className="relative lg:row-span-2">
              <div className="absolute inset-px rounded-2xl bg-surface-2 max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]" />
              <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(theme(borderRadius.xl)+1px)] border border-border max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                <div className="px-8 pb-3 pt-8 sm:px-10 sm:pb-0 sm:pt-10">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-muted mb-3">
                    <CalendarClock className="h-5 w-5 text-primary" />
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-tertiary">Stage 03</p>
                  <p className="mt-2 text-lg font-medium tracking-tight text-foreground max-lg:text-center">
                    Ship with reliability
                  </p>
                  <p className="mt-2 max-w-lg text-sm/6 text-text-secondary max-lg:text-center">
                    Publish on schedule with schema, sitemap, and metadata kept aligned on every release.
                  </p>
                </div>
                <div className="relative min-h-[20rem] w-full grow">
                  <div className="absolute bottom-0 left-8 right-0 top-8 overflow-hidden rounded-tl-xl code-block shadow-2xl outline outline-1 outline-white/10">
                    <div className="flex bg-white/5 outline outline-1 outline-white/10">
                      <div className="-mb-px flex text-sm/6 font-medium text-[#9B9BA5]">
                        <div className="border-b border-r border-b-white/20 border-r-white/10 bg-white/5 px-4 py-2 text-[#E0E0E4]">
                          app/blog/[slug]/page.tsx
                        </div>
                        <div className="border-r border-white/10 px-4 py-2">metadata.ts</div>
                      </div>
                    </div>
                    <div className="px-4 pb-10 pt-4 font-mono text-sm leading-7 text-left overflow-x-auto whitespace-pre">
                      {codeLines.map((item, i) => (
                        <div key={i} className="flex">
                          <span className="select-none w-8 text-right mr-3 text-[#4A4A52] text-xs leading-7">
                            {i + 1}
                          </span>
                          <span dangerouslySetInnerHTML={{ __html: item.line || "&nbsp;" }} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="pointer-events-none absolute inset-px rounded-2xl shadow outline outline-1 outline-black/5 max-lg:rounded-b-[2rem] lg:rounded-r-[2rem]" />
            </motion.article>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
