"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Plug } from "lucide-react";

import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

// ── Inline mockup visuals ──────────────────────────────────────────────────

function IntegrationOrbit() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-2 p-8 shadow-[0_4px_40px_rgba(0,0,0,0.06)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(5,150,105,0.08)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative flex items-center justify-center py-6">
        <div className="relative h-72 w-72">
          <div className="absolute inset-0 rounded-full border border-border bg-white/70 shadow-[inset_0px_-18px_30px_rgba(0,0,0,0.08)]" />
          <div className="absolute inset-6 rounded-full border border-border/70 bg-surface-1/70" />
          <div className="absolute inset-12 rounded-full border border-primary/20 bg-primary/[0.04]" />

          <div className="absolute inset-0 animate-[spin_32s_linear_infinite]">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2">
              <div className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-white/90 ring-1 ring-black/5 shadow-lg">
                <Image
                  src="/WordPress_blue_logo.svg.png"
                  alt="WordPress"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <div className="absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-text-secondary shadow-sm ring-1 ring-black/10 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  WordPress
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 animate-[spin_32s_linear_infinite] [animation-direction:reverse]">
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
              <div className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-white/90 ring-1 ring-black/5 shadow-lg">
                <Image
                  src="/nextjs.jpg"
                  alt="Next.js"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <div className="absolute bottom-full left-1/2 mb-3 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-text-secondary shadow-sm ring-1 ring-black/10 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                  Next.js
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 animate-[spin_40s_linear_infinite]">
            <div className="absolute right-0 top-1/2 -translate-y-1/2">
              <div className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-white/90 ring-1 ring-black/5 shadow-lg">
                <Image
                  src="/shopify-bag-icon-symbol-logo-701751695132537nenecmhs0u.png"
                  alt="Shopify"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
                <div className="absolute left-full top-1/2 ml-3 -translate-y-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-text-secondary shadow-sm ring-1 ring-black/10 opacity-0 translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  Shopify
                </div>
              </div>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white ring-1 ring-black/10 shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
              <Image
                src="/favicon.png"
                alt="Autoblogwriter"
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step data ──────────────────────────────────────────────────────────────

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
          className="mx-auto max-w-3xl text-center mb-20 md:mb-28"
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
          <span id="integrations" className="block scroll-mt-28" />
          <motion.p variants={fadeInUp} className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            Integrations
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="font-display text-3xl font-bold sm:text-4xl md:text-5xl tracking-tight text-foreground"
          >
            Publish content while you sleep.
          </motion.h2>
          <motion.p variants={fadeInUp} className="mt-4 text-text-secondary text-base md:text-lg">
            Autoblogwriter fits into your existing workflow. Connect Next.js, WordPress, and Shopify in minutes,
            then let structured publishing run on autopilot.
          </motion.p>
          <motion.div variants={fadeInUp} className="mt-6 flex justify-center">
            <Link
              href="/integrations"
              className="group inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-[var(--accent-hover)]"
              onClick={() => {
                trackMarketingEvent("marketing_nav_clicked", {
                  section: "how_it_works",
                  position: "how_it_works_integrations",
                  cta_label: "See all integrations",
                  cta_destination: "/integrations",
                });
              }}
            >
              See all integrations
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>

        <div className="mx-auto max-w-6xl">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center"
          >
            <motion.div variants={fadeInUp}>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex flex-col gap-1.5">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-accent-muted px-2.5 py-0.5 text-xs font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
                    <Plug className="h-3 w-3" />
                    Connect
                  </span>
                </div>
              </div>

              <h3 className="font-display text-2xl font-bold sm:text-3xl tracking-tight text-foreground mb-4">
                Plug into Next.js, WordPress, and Shopify in minutes.
              </h3>
              <p className="text-text-secondary text-base md:text-lg leading-relaxed mb-6">
                Autoblogwriter sits between your app and your CMS. Add the Next.js SDK, connect
                WordPress or Shopify once, and publishing starts flowing without new workflows.
              </p>

              <ul className="space-y-2.5">
                {[
                  "Next.js App Router helpers for SEO-safe rendering",
                  "Shopify blog publishing via secure client credentials",
                  "Zero manual steps after initial connection",
                ].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3 w-3 text-primary" />
                    </span>
                    <span className="text-sm text-text-secondary">{bullet}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <IntegrationOrbit />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
