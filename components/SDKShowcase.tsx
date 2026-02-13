"use client"

import Link from "next/link"
import { ArrowRight, Check } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations"

const features = [
    "Pre-built React components for blog list and post pages",
    "SEO helpers with automatic meta tags and sitemaps",
    "Webhook events for build triggers and notifications",
    "Auto-scheduler with configurable frequency and timing",
]

const codeLines = [
    '<span class="syntax-comment">// app/blog/[slug]/page.tsx</span>',
    '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">,</span> <span class="syntax-function">generatePostMetadata</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/next"</span><span class="syntax-punctuation">;</span>',
    '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">BlogPost</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/react"</span><span class="syntax-punctuation">;</span>',
    '<span class="syntax-keyword">import type</span> <span class="syntax-punctuation">{</span> <span class="syntax-type">Metadata</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"next"</span><span class="syntax-punctuation">;</span>',
    '',
    '<span class="syntax-keyword">type</span> <span class="syntax-type">Props</span> <span class="syntax-punctuation">=</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">params</span><span class="syntax-punctuation">:</span> <span class="syntax-type">Promise</span><span class="syntax-punctuation">&lt;{</span> <span class="syntax-function">slug</span><span class="syntax-punctuation">:</span> <span class="syntax-type">string</span> <span class="syntax-punctuation">}&gt;</span> <span class="syntax-punctuation">};</span>',
    '',
    '<span class="syntax-keyword">export async function</span> <span class="syntax-function">generateMetadata</span><span class="syntax-punctuation">({</span> <span class="syntax-function">params</span> <span class="syntax-punctuation">}:</span> <span class="syntax-type">Props</span><span class="syntax-punctuation">)</span> <span class="syntax-punctuation">{</span>',
    '  <span class="syntax-keyword">const</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">slug</span> <span class="syntax-punctuation">}</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">params</span><span class="syntax-punctuation">;</span>',
    '  <span class="syntax-keyword">return</span> <span class="syntax-function">generatePostMetadata</span><span class="syntax-punctuation">(</span><span class="syntax-function">slug</span><span class="syntax-punctuation">);</span>',
    '<span class="syntax-punctuation">}</span>',
    '',
    '<span class="syntax-keyword">export default async function</span> <span class="syntax-function">PostPage</span><span class="syntax-punctuation">({</span> <span class="syntax-function">params</span> <span class="syntax-punctuation">}:</span> <span class="syntax-type">Props</span><span class="syntax-punctuation">)</span> <span class="syntax-punctuation">{</span>',
    '  <span class="syntax-keyword">const</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">slug</span> <span class="syntax-punctuation">}</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">params</span><span class="syntax-punctuation">;</span>',
    '  <span class="syntax-keyword">const</span> <span class="syntax-function">post</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">fetchBlogPost</span><span class="syntax-punctuation">(</span><span class="syntax-function">slug</span><span class="syntax-punctuation">);</span>',
    '  <span class="syntax-keyword">return</span> <span class="syntax-punctuation">(</span>',
    '    <span class="syntax-punctuation">&lt;</span><span class="syntax-type">main</span><span class="syntax-punctuation">&gt;</span>',
    '      <span class="syntax-punctuation">&lt;</span><span class="syntax-type">BlogPost</span> <span class="syntax-function">post</span><span class="syntax-punctuation">={</span><span class="syntax-function">post</span><span class="syntax-punctuation">}</span> <span class="syntax-punctuation">/&gt;</span>',
    '    <span class="syntax-punctuation">&lt;/</span><span class="syntax-type">main</span><span class="syntax-punctuation">&gt;</span>',
    '  <span class="syntax-punctuation">);</span>',
    '<span class="syntax-punctuation">}</span>',
]

export function SDKShowcase() {
    return (
        <section className="relative py-24 md:py-32 bg-surface-1">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left — text */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewportConfig}
                    >
                        <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                            For Developers
                        </motion.p>
                        <motion.h2
                            variants={fadeInUp}
                            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl mb-6"
                        >
                            No backend. No CMS.{" "}
                            <span className="gradient-text">Just your code.</span>
                        </motion.h2>
                        <motion.p variants={fadeInUp} className="text-text-secondary text-lg mb-8 max-w-lg">
                            Drop in our React components, connect your Next.js app, and you&apos;re live. SEO, scheduling, and webhooks are handled for you.
                        </motion.p>
                        <motion.ul variants={fadeInUp} className="space-y-3 mb-8">
                            {features.map((feature) => (
                                <li key={feature} className="flex items-center gap-3 text-sm text-text-secondary">
                                    <Check className="h-4 w-4 text-primary shrink-0" />
                                    {feature}
                                </li>
                            ))}
                        </motion.ul>
                        <motion.div variants={fadeInUp}>
                            <Button variant="outline" asChild>
                                <Link href="https://docs.autoblogwriter.app/">
                                    Read the Docs
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right — code editor */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
                        viewport={viewportConfig}
                    >
                        <div className="rounded-2xl border border-black/10 code-block overflow-hidden glow-accent">
                            {/* File path bar */}
                            <div className="flex items-center border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
                                <span className="text-xs font-mono text-[#9B9BA5]">app/blog/[slug]/page.tsx</span>
                            </div>
                            {/* Code */}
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
    )
}
