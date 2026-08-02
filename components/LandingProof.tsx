"use client";

import { useRef } from "react";
import { Cpu, TrendingUp, Zap, Search, Globe, FileText } from "lucide-react";
import { motion } from "framer-motion";

import { viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function LandingProof() {
    const didTrackSection = useRef(false);

    return (
        <motion.div
            id="features"
            className="bg-background py-24 sm:py-32 scroll-mt-16"
            viewport={viewportConfig}
            onViewportEnter={() => {
                if (didTrackSection.current) return;
                didTrackSection.current = true;
                trackMarketingEvent("marketing_section_viewed", { section: "landing_proof" });
            }}
        >
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
                <h2 className="text-sm font-medium text-primary tracking-wide uppercase">Zero-touch execution</h2>
                <p className="mt-2 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                    Run your agentic SEO workflow end to end
                </p>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">

                    {/* Card 1: Large (Span 4) - Real Blog Post */}
                    <div className="flex p-px lg:col-span-4 rounded-[2rem] max-lg:rounded-t-[2.5rem] lg:rounded-tl-[2.5rem] bg-surface-1 shadow-sm ring-1 ring-border group relative overflow-hidden">
                        <div className="w-full flex md:flex-row flex-col overflow-hidden">
                            <div className="md:w-1/2 w-full bg-surface-2 p-6 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-border relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

                                {/* Mockup Blog Post */}
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8, ease: "easeOut" }}
                                    viewport={{ once: true }}
                                    className="w-full max-w-sm bg-background rounded-xl overflow-hidden shadow-xl border border-border z-10"
                                >
                                    <div className="h-32 w-full bg-surface-2 relative overflow-hidden flex items-center justify-center">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-blue-500/20" />
                                        <Globe className="size-8 text-primary/50" />
                                    </div>
                                    <div className="p-5">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-1 rounded">SEO Strategy</span>
                                            <span className="text-[10px] text-text-tertiary">5 min read</span>
                                        </div>
                                        <h4 className="text-lg font-bold text-foreground leading-tight mb-2">Automating SEO Metadata for SSR Apps</h4>
                                        <div className="text-xs text-text-secondary font-serif leading-relaxed mt-4 min-h-[4rem]">
                                            {"Modern React applications require consistent metadata, structured data, and sitemap management. Without automation, this becomes infinitely fragile."
                                                .split(" ")
                                                .map((word, i) => (
                                                    <motion.span
                                                        key={i}
                                                        initial={{ opacity: 0, filter: "blur(4px)" }}
                                                        whileInView={{ opacity: 1, filter: "blur(0px)" }}
                                                        transition={{ duration: 0.2, delay: 0.5 + i * 0.1 }}
                                                        viewport={{ once: true }}
                                                    >
                                                        {word}{" "}
                                                    </motion.span>
                                                ))}
                                            <motion.span
                                                initial={{ opacity: 0 }}
                                                whileInView={{ opacity: [0, 1, 0] }}
                                                transition={{ duration: 0.7, repeat: Infinity }}
                                                className="inline-block w-1.5 h-3 bg-primary ml-1 translate-y-0.5"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                            <div className="p-10 md:w-1/2 w-full flex-1 flex flex-col justify-center">
                                <h3 className="text-sm/4 font-semibold text-primary flex items-center gap-2">
                                    <FileText className="size-4" /> Editorial Quality
                                </h3>
                                <p className="mt-2 text-xl font-semibold tracking-tight text-foreground">Production-Ready Articles</p>
                                <p className="mt-3 text-sm/6 text-text-secondary leading-relaxed">
                                    AutoBlogWriter generates authoritative, deeply researched content styled to look native to your site. It includes clean formatting, validated metadata, and compelling hooks out of the box.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Small (Span 2) - Agentic Prompt Output */}
                    <div className="flex p-px lg:col-span-2 rounded-[2rem] lg:rounded-tr-[2.5rem] bg-surface-1 shadow-sm ring-1 ring-border relative overflow-hidden group">
                        <div className="w-full flex flex-col overflow-hidden">
                            <div className="h-64 w-full bg-[#0d1117] border-b border-border overflow-hidden relative p-4 flex flex-col items-center justify-center">
                                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-blue-500/10 pointer-events-none transition-opacity duration-500 group-hover:opacity-70" />

                                {/* Glow Effect */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-500/10 rounded-full blur-[40px] pointer-events-none" />

                                <div className="relative z-10 w-full max-w-[260px] rounded-xl border border-white/10 bg-black/40 shadow-2xl overflow-hidden backdrop-blur-md">
                                    {/* Terminal Header */}
                                    <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/10 bg-white/5">
                                        <div className="size-2 rounded-full bg-red-500/50" />
                                        <div className="size-2 rounded-full bg-yellow-500/50" />
                                        <div className="size-2 rounded-full bg-emerald-500/50" />
                                        <span className="ml-2 text-[9px] text-gray-500 font-mono tracking-wider">Agent Chat / CLI</span>
                                    </div>

                                    <div className="p-3.5 font-mono text-[11px] leading-relaxed">
                                        <div className="flex items-start gap-2">
                                            <span className="text-emerald-400 font-bold shrink-0">❯</span>
                                            <div className="text-gray-300 break-words w-full">
                                                <span className="text-blue-400">/skill</span>{' '}
                                                {"generate a post about agentic SEO, include a hero image and schema"
                                                    .split("")
                                                    .map((char, i) => (
                                                        <motion.span
                                                            key={i}
                                                            initial={{ opacity: 0 }}
                                                            whileInView={{ opacity: 1 }}
                                                            transition={{ duration: 0.015, delay: 0.3 + i * 0.02 }}
                                                            viewport={{ once: true }}
                                                        >
                                                            {char}
                                                        </motion.span>
                                                    ))}
                                                <motion.span
                                                    initial={{ opacity: 1 }}
                                                    animate={{ opacity: [1, 0, 1] }}
                                                    transition={{ duration: 0.8, repeat: Infinity }}
                                                    className="inline-block w-1.5 h-3 bg-emerald-400 ml-0.5 align-middle"
                                                />
                                            </div>
                                        </div>

                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            whileInView={{ opacity: 1 }}
                                            transition={{ delay: 1.8, duration: 0.3 }}
                                            viewport={{ once: true }}
                                            className="mt-4 flex items-center gap-2 text-gray-400 text-[10px]"
                                        >
                                            <svg className="animate-spin size-3 text-emerald-500/70" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Synthesizing assets...
                                        </motion.div>

                                        <div className="mt-3.5 grid grid-cols-2 gap-2 text-[9px] sm:text-[10px] w-full">
                                            {[
                                                { label: "blog_post.md", color: "text-emerald-300", bg: "bg-emerald-500/10", border: "border-emerald-500/20", delay: 1.8 },
                                                { label: "hero_img.png", color: "text-blue-300", bg: "bg-blue-500/10", border: "border-blue-500/20", delay: 2.0 },
                                                { label: "schema.jsonld", color: "text-violet-300", bg: "bg-violet-500/10", border: "border-violet-500/20", delay: 2.2 },
                                                { label: "metadata.json", color: "text-amber-300", bg: "bg-amber-500/10", border: "border-amber-500/20", delay: 2.4 },
                                            ].map((asset, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                                    transition={{ delay: asset.delay, duration: 0.4 }}
                                                    viewport={{ once: true }}
                                                    className={`rounded border ${asset.border} ${asset.bg} py-1.5 px-2 flex items-center gap-1.5 ${asset.color}`}
                                                >
                                                    <svg className="size-2.5 opacity-70 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                    <span className="truncate">{asset.label}</span>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6 xl:p-8 flex-1 flex flex-col justify-end">
                                <h3 className="text-sm/4 font-semibold text-emerald-500 flex items-center gap-2">
                                    <Zap className="size-4" /> Agentic Prompting
                                </h3>
                                <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">Prompt In, Assets Out</p>
                                <p className="mt-2 text-sm/6 text-text-secondary">
                                    One request can generate the blog post, hero image, and validated metadata, and return the asset links from your workspace.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Small (Span 2) - Pipeline Animation */}
                    <div className="flex p-px lg:col-span-2 rounded-[2rem] lg:rounded-bl-[2.5rem] bg-surface-1 shadow-sm ring-1 ring-border relative overflow-hidden">
                        <div className="w-full flex flex-col overflow-hidden">
                            <div className="h-64 w-full bg-[#0d1117] p-6 flex flex-col justify-center border-b border-border overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 pointer-events-none" />

                                <div className="flex flex-col gap-4 w-full max-w-[200px] mx-auto z-10">
                                    {['Extract', 'Generate', 'Optimize', 'Publish'].map((step, i) => (
                                        <div key={step} className="relative">
                                            <motion.div
                                                initial={{ opacity: 0.3, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.4, duration: 0.5 }}
                                                className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-2"
                                            >
                                                <div className="size-2 rounded-full bg-blue-400 animate-pulse" />
                                                <span className="text-sm font-medium text-gray-200">{step}</span>
                                            </motion.div>
                                            {i < 3 && (
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    whileInView={{ height: "1rem" }}
                                                    transition={{ delay: (i * 0.4) + 0.2, duration: 0.3 }}
                                                    className="w-0.5 bg-blue-500/30 absolute left-5 top-full"
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="p-6 xl:p-8 flex-1 flex flex-col justify-end">
                                <h3 className="text-sm/4 font-semibold text-blue-500 flex items-center gap-2">
                                    <Zap className="size-4" /> Zero-Touch
                                </h3>
                                <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">Publishing Automation</p>
                                <p className="mt-2 text-sm/6 text-text-secondary">
                                    Validate then execute idea, draft, schedule, and publish as one agentic run with deterministic outputs.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Card 4: Large-ish (Span 4) - Context/Scanning Animation */}
                    <div className="flex p-px lg:col-span-4 rounded-[2rem] max-lg:rounded-b-[2.5rem] lg:rounded-br-[2.5rem] bg-surface-1 shadow-sm ring-1 ring-border relative overflow-hidden">
                        <div className="w-full flex md:flex-row flex-col overflow-hidden">
                            <div className="p-10 md:w-1/2 w-full flex-1 flex flex-col justify-center border-b md:border-b-0 md:border-r border-border">
                                <h3 className="text-sm/4 font-semibold text-rose-500 flex items-center gap-2">
                                    <Cpu className="size-4" /> Artificial Intelligence
                                </h3>
                                <p className="mt-2 text-xl font-semibold tracking-tight text-foreground">Understands Your Product</p>
                                <p className="mt-3 text-sm/6 text-text-secondary leading-relaxed">
                                    We crawl your site, extract your tone, and understand your features perfectly. No prompt engineering required. Your articles sound like your team wrote them.
                                </p>
                            </div>

                            <div className="md:w-1/2 w-full bg-surface-2 p-6 flex items-center justify-center relative overflow-hidden h-80 md:h-auto">
                                {/* Background grid */}
                                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_24px]"></div>

                                <div className="relative w-full max-w-xs aspect-square">
                                    {/* Fake website card */}
                                    <div className="absolute inset-4 bg-background border border-border rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.1)] overflow-hidden z-10">
                                        <div className="bg-surface-2 w-full h-8 border-b border-border flex items-center px-3 gap-1.5">
                                            <div className="size-2 rounded-full bg-red-500/50" />
                                            <div className="size-2 rounded-full bg-yellow-500/50" />
                                            <div className="size-2 rounded-full bg-green-500/50" />
                                        </div>
                                        <div className="p-4 space-y-3">
                                            <div className="h-4 w-2/3 bg-surface-2 rounded-md" />
                                            <div className="h-16 w-full bg-surface-2 rounded-md" />
                                            <div className="h-4 w-1/2 bg-surface-2 rounded-md" />
                                        </div>
                                    </div>

                                    {/* Scanning laser line */}
                                    <motion.div
                                        initial={{ top: "10%" }}
                                        animate={{ top: ["10%", "90%", "10%"] }}
                                        transition={{ duration: 4, ease: "linear", repeat: Infinity }}
                                        className="absolute left-0 right-0 h-0.5 bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.8)] z-20"
                                    />

                                    {/* Extracted nodes floating out */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 flex items-center justify-center">
                                        {[
                                            { label: "Competitors", icon: Search, color: "text-orange-500", x: [-40, -100, -110], y: [-40, -60, -70], delay: 0 },
                                            { label: "Features", icon: Zap, color: "text-blue-500", x: [40, 100, 110], y: [-50, -70, -80], delay: 1.2 },
                                            { label: "Keywords", icon: FileText, color: "text-primary", x: [40, 100, 110], y: [40, 60, 70], delay: 2.4 },
                                            { label: "Pain Points", icon: TrendingUp, color: "text-rose-500", x: [-40, -100, -110], y: [40, 60, 70], delay: 0.6 },
                                            { label: "Tone", icon: Globe, color: "text-purple-500", x: [0, 0, 0], y: [-60, -90, -100], delay: 1.8 },
                                        ].map((badge) => (
                                            <motion.div
                                                key={badge.label}
                                                initial={{ opacity: 0, x: 0, y: 0, scale: 0.5 }}
                                                animate={{
                                                    opacity: [0, 1, 1, 0],
                                                    x: [0, badge.x[0], badge.x[1], badge.x[2]],
                                                    y: [0, badge.y[0], badge.y[1], badge.y[2]],
                                                    scale: [0.5, 1, 1, 0.9]
                                                }}
                                                transition={{ duration: 4, delay: badge.delay, repeat: Infinity, ease: "easeOut" }}
                                                className="absolute bg-background border border-border text-xs px-2.5 py-1.5 rounded-md shadow-xl flex items-center gap-1.5 whitespace-nowrap drop-shadow-md font-medium"
                                            >
                                                <badge.icon className={`size-3.5 ${badge.color}`} /> {badge.label}
                                            </motion.div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </motion.div>
    );
}
