"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lightbulb,
  FileText,
  Code2,
  UploadCloud,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const architectureSteps = [
  {
    id: "idea",
    title: "Idea & Intent",
    description: "Provide a seed keyword or URL. We extract entity intent and build a topical map.",
    icon: Lightbulb,
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/30",
    code: `// Initial webhook payload
{
  "entity": "project_management_software",
  "intent": "informational_comparison",
  "target_audience": "startup_founders",
  "features": [
    "agile",
    "kanban",
    "time_tracking"
  ]
}`
  },
  {
    id: "draft",
    title: "Structured Draft",
    description: "AI generates highly structured, readable content that answers user intent.",
    icon: FileText,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/30",
    code: `## Top 5 Tools for Lean Teams
    
Startups don't have time for complex setups. 
Here are the exact tools high-growth teams...

### 1. Jira: The Enterprise Standard
*Pros*: Highly customizable, Integrates with everything.
*Cons*: Steep learning curve for non-technical users.

### 2. Linear: Built for Speed
*Pros*: Keyboard-first, opinionated, incredibly fast.
*Cons*: Lacks built-in time tracking or invoicing.`
  },
  {
    id: "metadata",
    title: "Metadata & Schema",
    description: "Auto-generate validated JSON-LD schema, Open Graph tags, and canonicals.",
    icon: Code2,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10",
    border: "border-indigo-400/30",
    code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Top 5 Tools for Lean Teams",
  "author": {
    "@type": "Organization",
    "name": "Acme SaaS"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Acme SaaS",
    "logo": {
      "@type": "ImageObject",
      "url": "https://acme.com/logo.png"
    }
  },
  "datePublished": "2024-03-15T08:00:00Z"
}
</script>`
  },
  {
    id: "publish",
    title: "CMS Sync",
    description: "Push securely to React SSR apps, WordPress, or Shopify via API.",
    icon: UploadCloud,
    color: "text-purple-400",
    bg: "bg-purple-400/10",
    border: "border-purple-400/30",
    code: `import { createClient } from '@supabase/supabase-js'

const supabase = createClient(URL, KEY)

// Seamless database sync
const { data, error } = await supabase
  .from('blog_posts')
  .insert([
    { 
      slug: 'project-management-tools-startups',
      title: 'Top 5 Tools for Lean Teams',
      content_html: htmlBody,
      published_at: new Date().toISOString()
    }
  ])
  .select()`
  },
  {
    id: "sitemap",
    title: "Dynamic Sitemap",
    description: "Automatically ping your on-demand revalidation endpoints.",
    icon: RefreshCw,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/30",
    code: `// Next.js App Router API Route
import { revalidatePath, revalidateTag } from 'next/cache'

export async function POST(request: Request) {
  const { path, tag, secret } = await request.json()
  
  if (secret !== process.env.REVALIDATION_TOKEN) {
    return new Response('Unauthorized', { status: 401 })
  }

  // Purge CDN + Edge Cache
  revalidatePath(path)
  revalidateTag(tag)
  
  return Response.json({ revalidated: true, now: Date.now() })
}`
  },
  {
    id: "seo-score",
    title: "SEO Score & Fix",
    description: "Every draft is scored against a 10-check SEO rubric, with one-click AI fixes.",
    icon: CheckCircle2,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/50",
    code: `// POST /workspaces/:ws/posts/:id/seo-fix
{
  "score": 92,
  "checks": {
    "title_length": "pass",
    "meta_description": "pass",
    "heading_structure": "pass",
    "keyword_placement": "pass",
    "readability": "pass",
    "internal_links": "warn",
    "image_alt_text": "pass",
    "canonical_url": "pass",
    "schema_valid": "pass",
    "content_depth": "pass"
  },
  "applied_fixes": [
    "Shortened meta description to 155 chars",
    "Added target keyword to H2"
  ]
}`
  }
];

export function HowItWorks() {
  const didTrackSection = useRef(false);
  const [activeStep, setActiveStep] = useState(architectureSteps[0]);

  return (
    <section id="how-it-works" className="relative py-24 md:py-32 overflow-hidden bg-[#0A0A0A] border-y border-[rgba(255,255,255,0.05)]">
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_top_right,_rgba(5,150,105,0.15)_0%,_transparent_60%)] pointer-events-none mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_bottom_left,_rgba(37,99,235,0.1)_0%,_transparent_60%)] pointer-events-none mix-blend-screen" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,rgba(0,0,0,1),rgba(255,255,255,0))] opacity-[0.03] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">

        {/* Header */}
        <motion.div
          className="mx-auto max-w-3xl text-center mb-16 lg:mb-24"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          onViewportEnter={() => {
            if (didTrackSection.current) return;
            didTrackSection.current = true;
            trackMarketingEvent("marketing_section_viewed", {
              section: "solution_architecture",
              position: "solution_architecture",
            });
          }}
        >
          <motion.div variants={fadeInUp} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-neutral-300 backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full size-2 bg-primary"></span>
            </span>
            Solution Architecture
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-tight sm:leading-[1.1]"
          >
            A deterministic pipeline <br className="hidden sm:block" />
            for <span className="text-primary opacity-90">SEO growth.</span>
          </motion.h2>

          <motion.p variants={fadeInUp} className="mt-6 text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Content creation is only half the battle. AutoBlogWriter handles the entire lifecycle—from structured generation to schema validation and indexation pings.
          </motion.p>
        </motion.div>

        {/* Interactive Architecture Split Pane */}
        <div className="mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-16 items-start">

            {/* Left: Tab List */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="flex flex-col gap-3 relative"
            >
              <div className="absolute left-[27px] top-[40px] bottom-[40px] w-px bg-white/10 hidden sm:block" />

              {architectureSteps.map((step) => {
                const isActive = activeStep.id === step.id;
                return (
                  <motion.button
                    key={step.id}
                    variants={fadeInUp}
                    onClick={() => {
                      setActiveStep(step);
                      trackMarketingEvent("marketing_how_it_works_step_clicked", {
                        section: "how_it_works",
                        step_id: step.id,
                        step_title: step.title,
                      });
                    }}
                    className={`relative text-left flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 group
                      ${isActive ? 'bg-white/5 border border-white/10 shadow-lg' : 'hover:bg-white/[0.02] border border-transparent'}
                    `}
                  >
                    <div className={`
                      relative z-10 flex size-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-300
                      ${isActive ? `bg-[#14141A] ${step.border} shadow-[0_0_20px_rgba(0,0,0,0.3)]` : 'bg-[#14141A] border-white/5 group-hover:border-white/20'}
                    `}>
                      <step.icon className={`size-5 transition-colors duration-300 ${isActive ? step.color : 'text-neutral-500 group-hover:text-neutral-300'}`} />
                    </div>

                    <div className="pt-1">
                      <h3 className={`text-base font-bold transition-colors duration-300 ${isActive ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'}`}>
                        {step.title}
                      </h3>
                      <p className={`mt-1 text-sm leading-relaxed transition-colors duration-300 ${isActive ? 'text-neutral-300' : 'text-neutral-500 group-hover:text-neutral-400'}`}>
                        {step.description}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Right: Code/Terminal Window */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewportConfig}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl border border-white/10 bg-[#0F0F13] shadow-2xl shadow-black overflow-hidden lg:sticky lg:top-32"
            >
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#14141A]">
                <div className="flex items-center gap-2">
                  <div className="size-3 rounded-full bg-red-500/80 border border-red-500" />
                  <div className="size-3 rounded-full bg-yellow-500/80 border border-yellow-500" />
                  <div className="size-3 rounded-full bg-green-500/80 border border-green-500" />
                </div>
                <div className="text-xs font-mono text-neutral-500 flex items-center gap-2">
                  <activeStep.icon className={`size-3.5 ${activeStep.color}`} />
                  pipeline_{activeStep.id}.ts
                </div>
              </div>

              {/* Code Content */}
              <div className="relative h-[24rem] sm:h-[28rem] lg:h-[32rem] p-6 overflow-auto custom-scrollbar">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="font-mono text-sm leading-relaxed"
                  >
                    <pre className="text-neutral-300">
                      <code>
                        {activeStep.code.split('\n').map((line, i) => {
                          const isComment = line.trim().startsWith('//');
                          const isKeyword = ['import', 'const', 'export', 'async', 'await', 'return', 'from', 'if'].some(kw => line.includes(kw));
                          const isString = line.includes("'") || line.includes('"');
                          const isHtml = line.includes('<') && line.includes('>');

                          return (
                            <div key={i} className="table-row">
                              <span className="table-cell text-right pr-6 text-neutral-700 select-none opacity-50 text-xs">
                                {i + 1}
                              </span>
                              <span className={`table-cell whitespace-pre-wrap
                                ${isComment ? 'text-neutral-500 italic' : ''}
                                ${!isComment && isKeyword ? 'text-primary' : ''}
                                ${!isComment && isString && !isHtml ? 'text-emerald-300' : ''}
                                ${!isComment && isHtml ? 'text-blue-300' : ''}
                                ${!isComment && !isKeyword && !isString && !isHtml ? 'text-neutral-300' : ''}
                              `}>
                                {line}
                              </span>
                            </div>
                          );
                        })}
                      </code>
                    </pre>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* Scrollbar hide for code block */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `}} />
    </section>
  );
}
