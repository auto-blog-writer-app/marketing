"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { useState, useEffect, useRef } from "react";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const HERO_SUBHEADLINE =
  "Generate, publish, index, and revalidate automatically. No CMS. No manual posting.";

const words = ["React", "Remix", "Astro", "Vite", "Svelte", "Nuxt", "+ More"];

export function Hero() {
  const signupHref = getSignupUrl();
  const didTrackSection = useRef(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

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
                Trusted by 500+ developers
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-text-secondary">
                <span>Google rankings + AI citations</span>
                <ChevronRight aria-hidden="true" className="size-5 text-text-tertiary" />
              </span>
            </Link>
          </div>

          <h1 className="mt-10 text-pretty text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            The SEO Infrastructure Layer <br className="hidden sm:block" />
            for{" "}
            <span className="relative inline-grid pb-2">
              {/* Invisible placeholder to maintain width and height */}
              <span className="invisible pr-2 text-primary">SSR Apps.</span>
              <span
                key={wordIndex}
                className="absolute left-0 top-0 gradient-text whitespace-nowrap tracking-tight pb-2"
              >
                {words[wordIndex]}
              </span>
            </span>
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

          {/* Social Proof & Small CTA subtext */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <Image
                  key={i}
                  className="inline-block h-8 w-8 rounded-full ring-2 ring-background grayscale opacity-80"
                  src={`https://i.pravatar.cc/100?img=${i + 15}`}
                  width={32}
                  height={32}
                  loading="lazy"
                  alt=""
                />
              ))}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-text-secondary">
                Joined by <span className="font-semibold text-foreground">500+</span> other developers
              </span>
              <span className="text-xs font-medium text-text-tertiary">
                Live in production in under 5 minutes.
              </span>
            </div>
          </div>
        </div>

        {/* ── Right: screenshot + floating badges ── */}
        <div className="hidden lg:flex mx-auto mt-16 w-full max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:w-auto lg:max-w-none lg:flex-none xl:ml-24">
          <div className="relative w-full max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            {/* Screenshot */}
            <div className="-m-2 w-full max-w-[76rem] rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 shadow-xl">
              <Image
                src="/hero-workflow-screenshot.png"
                alt="Autoblogwriter workflow showing draft editor, SEO metadata/schema validation, and publish scheduling"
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
