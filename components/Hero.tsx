"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Check, Copy } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const HERO_SUBHEADLINE =
  "One agentic run researches, writes, and publishes your post — hero image, validated metadata, and JSON-LD schema included — to your Next.js, React, Astro, or WordPress site.";

const INSTALL_COMMAND = "npm install @autoblogwriter/sdk";

export function Hero() {
  const signupHref = getSignupUrl();
  const didTrackSection = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [copied, setCopied] = useState(false);

  const copyInstallCommand = async () => {
    try {
      await navigator.clipboard.writeText(INSTALL_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      trackMarketingEvent("marketing_cta_clicked", {
        section: "hero",
        position: "hero_install_snippet",
        cta_label: "Copy install command",
        cta_destination: "clipboard",
      });
    } catch {
      // Clipboard unavailable (unsupported browser or permissions) — ignore.
    }
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || didTrackSection.current) return;
        didTrackSection.current = true;
        trackMarketingEvent("marketing_section_viewed", { section: "hero" });
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate min-h-screen overflow-x-hidden bg-background"
    >
      {/* Fine dot grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,0,0,0.09) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Giant "#1" typographic watermark — editorial backdrop */}
      <div
        aria-hidden="true"
        className="absolute -z-10 select-none pointer-events-none hidden lg:block"
        style={{
          top: "50%",
          left: "50%",
          transform: "translate(-44%, -52%)",
          fontFamily: "var(--font-outfit)",
          fontSize: "clamp(220px, 38vw, 540px)",
          fontWeight: 700,
          color: "transparent",
          WebkitTextStroke: "1.5px rgba(5, 150, 105, 0.055)",
          letterSpacing: "-0.06em",
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        #1
      </div>

      {/* Radial glow — upper field */}
      <div
        aria-hidden="true"
        className="absolute -z-10 pointer-events-none"
        style={{
          top: "-20%",
          left: "20%",
          width: "80%",
          height: "90%",
          background:
            "radial-gradient(ellipse at 50% 10%, rgba(5,150,105,0.07) 0%, rgba(37,99,235,0.04) 40%, transparent 68%)",
        }}
      />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col items-center px-6 pb-14 sm:py-16 lg:flex-row lg:px-8 lg:py-20">
        {/* ── Left: content ── */}
        <div className="mx-auto w-full max-w-2xl shrink-0 lg:mx-0 lg:w-auto lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <Link href="/pricing" className="inline-flex flex-wrap items-center gap-x-6 gap-y-2 max-w-full">
              <span className="rounded-full bg-accent-muted px-3 py-1 text-sm/6 font-semibold text-text-secondary ring-1 ring-inset ring-[var(--border-accent)]">
                Agentic SEO infrastructure
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-text-secondary">
                <span>Google rankings + AI citations</span>
                <ChevronRight aria-hidden="true" className="size-5 text-text-tertiary" />
              </span>
            </Link>
          </div>

          <h1 className="mt-10 text-pretty text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            Rank on Google. Get cited by AI.{" "}
            <span className="gradient-text">On autopilot.</span>
          </h1>

          <p className="mt-8 text-pretty text-lg font-medium text-text-secondary sm:text-xl/8 max-w-xl">
            {HERO_SUBHEADLINE}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Start Free */}
            <Link
              href={signupHref}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_2px_16px_rgba(5,150,105,0.2)] transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_primary",
                  cta_label: "Start Free",
                  cta_destination: signupHref,
                });
              }}
            >
              Start Free
            </Link>

            {/* View Docs */}
            <Link
              href="https://docs.autoblogwriter.app/"
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg border border-border bg-surface-2 px-6 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-surface-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_secondary",
                  cta_label: "View Docs",
                  cta_destination: "https://docs.autoblogwriter.app/",
                });
              }}
            >
              View Docs
            </Link>
          </div>

          {/* Install snippet — verifiable, developer-first proof */}
          <div className="mt-8 flex flex-col gap-2">
            <button
              type="button"
              onClick={copyInstallCommand}
              className="group inline-flex w-fit max-w-full items-center gap-3 rounded-lg border border-border bg-surface-2 px-4 py-2.5 font-mono text-sm text-text-secondary shadow-sm transition-colors hover:bg-surface-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              aria-label="Copy npm install command"
            >
              <span className="select-none text-text-tertiary">$</span>
              <span className="truncate text-foreground">{INSTALL_COMMAND}</span>
              {copied ? (
                <Check className="size-4 shrink-0 text-primary" />
              ) : (
                <Copy className="size-4 shrink-0 text-text-tertiary transition-colors group-hover:text-text-secondary" />
              )}
            </button>
            <span className="text-xs font-medium text-text-tertiary">
              3-day free trial. No credit card required. Live in production in under 5 minutes.
            </span>
          </div>
        </div>

        {/* ── Right: screenshot + floating badges ── */}
        <div className="hidden lg:flex mx-auto mt-16 w-full max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:w-auto lg:max-w-none lg:flex-none xl:ml-24">
          <div className="relative w-full max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            {/* Screenshot */}
            <div className="-m-2 w-full max-w-[76rem] rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 shadow-xl">
              <Image
                src="/hero-workflow-screenshot.png"
                alt="AutoBlogWriter workflow showing draft editor, SEO metadata/schema validation, and publish scheduling"
                width={2560}
                height={1440}
                priority
                fetchPriority="high"
                quality={60}
                sizes="(min-width: 1536px) 1216px, (min-width: 1280px) 60vw, (min-width: 1024px) 52vw, 100vw"
                style={{ width: "100%", height: "auto" }}
                className="w-full rounded-md border border-border bg-surface-2 ring-1 ring-border"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
