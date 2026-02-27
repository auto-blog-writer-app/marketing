"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const highlights = [
  "Point Cursor, Windsurf, or Copilot to our LLM docs",
  "Drop-in React components for blog lists and post pages",
  "Built-in metadata, schema, and sitemap generation",
  "Instant integration—AI writes the plumbing for you",
];

const codeLines = [
  '<span class="syntax-comment">// src/routes/blog/[slug].tsx</span>',
  '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">,</span> <span class="syntax-function">generatePostMetadata</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk"</span><span class="syntax-punctuation">;</span>',
  '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">BlogPost</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/react"</span><span class="syntax-punctuation">;</span>',
  '<span class="syntax-keyword">import type</span> <span class="syntax-punctuation">{</span> <span class="syntax-type">SeoMetadata</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/types"</span><span class="syntax-punctuation">;</span>',
  "",
  '<span class="syntax-keyword">export async function</span> <span class="syntax-function">loadMetadata</span><span class="syntax-punctuation">(</span><span class="syntax-function">slug</span><span class="syntax-punctuation">):</span> <span class="syntax-type">Promise&lt;SeoMetadata&gt;</span> <span class="syntax-punctuation">{</span>',
  '  <span class="syntax-keyword">return</span> <span class="syntax-function">generatePostMetadata</span><span class="syntax-punctuation">(</span><span class="syntax-function">slug</span><span class="syntax-punctuation">);</span>',
  '<span class="syntax-punctuation">}</span>',
  "",
  '<span class="syntax-keyword">export async function</span> <span class="syntax-function">renderPostPage</span><span class="syntax-punctuation">({</span> <span class="syntax-function">slug</span> <span class="syntax-punctuation">})</span> <span class="syntax-punctuation">{</span>',
  '  <span class="syntax-keyword">const</span> <span class="syntax-function">post</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">(</span><span class="syntax-function">slug</span><span class="syntax-punctuation">);</span>',
  '  <span class="syntax-keyword">return</span> <span class="syntax-punctuation">&lt;</span><span class="syntax-type">BlogPost</span> <span class="syntax-function">post</span><span class="syntax-punctuation">={</span><span class="syntax-function">post</span><span class="syntax-punctuation">}</span> <span class="syntax-punctuation">/&gt;;</span>',
  '<span class="syntax-punctuation">}</span>',
];

export function SDKShowcase() {
  const didTrackSection = useRef(false);

  return (
    <section className="relative py-24 md:py-32 bg-surface-1">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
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
                section: "for_developers",
                position: "for_developers",
              });
            }}
          >
            <motion.p
              variants={fadeInUp}
              className="text-sm font-medium text-emerald-500 mb-3 tracking-wide uppercase flex items-center gap-2"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Built for AI Coding Assistants
            </motion.p>

            <motion.h2
              variants={fadeInUp}
              className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-6 max-w-xl text-foreground"
            >
              Have your AI build it.
              <br />
              <span className="text-text-secondary">Ready in 5 minutes.</span>
            </motion.h2>

            <motion.p
              variants={fadeInUp}
              className="text-text-secondary text-lg mb-8 max-w-lg"
            >
              Just feed our <code className="text-primary bg-primary/10 px-1.5 py-0.5 rounded text-sm font-mono">llms-full.txt</code> documentation to Cursor, Windsurf, or your favorite AI coding assistant. It will read the spec and integrate the SDK automatically.
            </motion.p>
            <motion.ul variants={fadeInUp} className="space-y-3 mb-8">
              {highlights.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
                  <Check className="h-4 w-4 text-primary shrink-0" />
                  {feature}
                </li>
              ))}
            </motion.ul>
            <motion.div variants={fadeInUp} className="flex items-center gap-4">
              <Button asChild>
                <Link
                  href="https://docs.autoblogwriter.app/llms-full.txt"
                  target="_blank"
                  onClick={() => {
                    trackMarketingEvent("marketing_docs_clicked", {
                      section: "for_developers",
                      position: "for_developers",
                      cta_label: "View LLM Docs",
                      cta_destination: "https://docs.autoblogwriter.app/llms-full.txt",
                    });
                  }}
                >
                  View LLM Docs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link
                  href="https://docs.autoblogwriter.app/"
                  target="_blank"
                  onClick={() => {
                    trackMarketingEvent("marketing_docs_clicked", {
                      section: "for_developers",
                      position: "for_developers",
                      cta_label: "Read the Docs",
                      cta_destination: "https://docs.autoblogwriter.app/",
                    });
                  }}
                >
                  Read Docs
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            viewport={viewportConfig}
          >
            <div className="rounded-2xl border border-black/10 code-block overflow-hidden glow-accent">
              <div className="flex items-center border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
                <span className="text-xs font-mono text-[#9B9BA5]">src/routes/blog/[slug].tsx</span>
              </div>
              <div className="p-5 font-mono text-[13px] leading-6 overflow-x-auto whitespace-pre">
                {codeLines.map((line, i) => (
                  <div key={i} className="flex">
                    <span className="select-none w-8 text-right mr-4 text-[#4A4A52] text-xs leading-6">
                      {i + 1}
                    </span>
                    <span dangerouslySetInnerHTML={{ __html: line || "&nbsp;" }} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
