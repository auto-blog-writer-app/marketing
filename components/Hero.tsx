"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { fadeInUp, staggerContainer } from "@/lib/animations"

const codeLines = [
    { line: '<span class="syntax-comment">// app/blog/page.tsx</span>' },
    { line: '<span class="syntax-keyword">import</span> <span class="syntax-function">Link</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"next/link"</span><span class="syntax-punctuation">;</span>' },
    { line: '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">fetchBlogPosts</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/next"</span><span class="syntax-punctuation">;</span>' },
    { line: '<span class="syntax-keyword">import</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">BlogPostList</span> <span class="syntax-punctuation">}</span> <span class="syntax-keyword">from</span> <span class="syntax-string">"@autoblogwriter/sdk/react"</span><span class="syntax-punctuation">;</span>' },
    { line: '' },
    { line: '<span class="syntax-keyword">export default async function</span> <span class="syntax-function">BlogPage</span><span class="syntax-punctuation">()</span> <span class="syntax-punctuation">{</span>' },
    { line: '  <span class="syntax-keyword">const</span> <span class="syntax-punctuation">{</span> <span class="syntax-function">posts</span> <span class="syntax-punctuation">}</span> <span class="syntax-punctuation">=</span> <span class="syntax-keyword">await</span> <span class="syntax-function">fetchBlogPosts</span><span class="syntax-punctuation">();</span>' },
    { line: '  <span class="syntax-keyword">return</span> <span class="syntax-punctuation">(</span>' },
    { line: '    <span class="syntax-punctuation">&lt;</span><span class="syntax-type">main</span><span class="syntax-punctuation">&gt;</span>' },
    { line: '      <span class="syntax-punctuation">&lt;</span><span class="syntax-type">BlogPostList</span> <span class="syntax-function">posts</span><span class="syntax-punctuation">={</span><span class="syntax-function">posts</span><span class="syntax-punctuation">}</span> <span class="syntax-function">linkComponent</span><span class="syntax-punctuation">={</span><span class="syntax-function">Link</span><span class="syntax-punctuation">}</span> <span class="syntax-punctuation">/&gt;</span>' },
    { line: '    <span class="syntax-punctuation">&lt;/</span><span class="syntax-type">main</span><span class="syntax-punctuation">&gt;</span>' },
    { line: '  <span class="syntax-punctuation">);</span>' },
    { line: '<span class="syntax-punctuation">}</span>' },
]

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
            {/* Background effects */}
            <div className="absolute inset-0 bg-grid opacity-40" />

            {/* Color wash blobs — visible on light backgrounds */}
            <div className="absolute top-[-15%] left-1/2 -translate-x-1/2 w-[1000px] h-[800px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.28)_0%,_transparent_55%)] pointer-events-none blur-3xl" />
            <div className="absolute top-[10%] right-[5%] w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(37,99,235,0.18)_0%,_transparent_55%)] pointer-events-none blur-3xl" />
            <div className="absolute top-[35%] left-[0%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(147,51,234,0.14)_0%,_transparent_55%)] pointer-events-none blur-3xl" />

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    className="flex flex-col items-center text-center max-w-5xl mx-auto"
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Badge */}
                    <motion.div variants={fadeInUp}>
                        <div className="inline-flex items-center rounded-full border border-border bg-surface-2 px-4 py-1.5 text-sm font-medium text-text-secondary mb-8 mt-8 shadow-sm">
                            <span className="relative flex h-2 w-2 mr-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                            </span>
                            Now in public beta
                        </div>
                    </motion.div>

                    {/* Headline */}
                    <motion.h1
                        variants={fadeInUp}
                        className="font-display text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6"
                    >
                        Stop writing blog posts.{" "}
                        <br className="hidden sm:block" />
                        <span className="gradient-text">Start ranking for them.</span>
                    </motion.h1>

                    {/* Subheadline */}
                    <motion.p
                        variants={fadeInUp}
                        className="max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl mb-10"
                    >
                        AI-generated posts, automatic scheduling, and built-in SEO — delivered
                        through a simple React SDK. Your blog runs itself.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 mb-8">
                        <Button variant="accent" size="lg" asChild>
                            <Link href="/pricing">
                                Start Free Trial
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                        <Button variant="outline" size="lg" asChild>
                            <Link href="#how-it-works">
                                See How It Works
                            </Link>
                        </Button>
                    </motion.div>

                    {/* Trust signals */}
                    <motion.div
                        variants={fadeInUp}
                        className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text-tertiary"
                    >
                        <span>No credit card required</span>
                        <span className="hidden sm:inline text-text-tertiary/40">|</span>
                        <span>14-day free trial</span>
                    </motion.div>

                    {/* Code window — dark inset with glow behind */}
                    <motion.div
                        variants={fadeInUp}
                        className="mt-16 w-full max-w-2xl relative"
                    >
                        {/* Colored glow behind code block */}
                        <div className="absolute -inset-12 bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.3)_0%,_rgba(37,99,235,0.15)_45%,_transparent_70%)] pointer-events-none blur-2xl" />

                        <div
                            className="relative rounded-2xl border border-black/10 code-block overflow-hidden shadow-2xl shadow-black/10"
                            style={{ transform: "perspective(2000px) rotateX(2deg)" }}
                        >
                            {/* Browser chrome */}
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/6 bg-white/3">
                                <div className="flex gap-1.5">
                                    <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                                    <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
                                    <div className="h-3 w-3 rounded-full bg-[#28c840]" />
                                </div>
                                <div className="flex-1 text-center">
                                    <span className="text-xs text-[#9B9BA5] font-mono">app/blog/page.tsx</span>
                                </div>
                            </div>
                            {/* Code content */}
                            <div className="p-5 font-mono text-sm leading-7 text-left overflow-x-auto whitespace-pre">
                                {codeLines.map((item, i) => (
                                    <div key={i} className="flex">
                                        <span className="select-none w-8 text-right mr-4 text-[#4A4A52] text-xs leading-7">
                                            {i + 1}
                                        </span>
                                        <span
                                            dangerouslySetInnerHTML={{ __html: item.line || "&nbsp;" }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
