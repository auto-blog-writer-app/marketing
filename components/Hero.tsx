"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const HERO_HEADLINE = "Turn SEO into a compounding growth system.";
const HERO_SUBHEADLINE =
  "Run a structured SEO engine that turns ideas into publish-ready content, enforces metadata and schema automatically, and builds predictable organic traffic over time.";

export function Hero() {
  const signupHref = getSignupUrl();

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-background">
      <svg
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full stroke-border [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
      >
        <defs>
          <pattern
            id="hero-grid-pattern"
            x="50%"
            y={-1}
            width={200}
            height={200}
            patternUnits="userSpaceOnUse"
          >
            <path d="M.5 200V.5H200" fill="none" />
          </pattern>
        </defs>
        <svg x="50%" y={-1} className="overflow-visible fill-surface-1">
          <path
            d="M-200 0h201v201h-201Z M600 0h201v201h-201Z M-400 600h201v201h-201Z M200 800h201v201h-201Z"
            strokeWidth={0}
          />
        </svg>
        <rect fill="url(#hero-grid-pattern)" width="100%" height="100%" strokeWidth={0} />
      </svg>

      <div
        aria-hidden="true"
        className="absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]"
      >
        <div
          className="aspect-[1108/632] w-[69.25rem] opacity-30"
          style={{
            background:
              "linear-gradient(90deg, rgba(5, 150, 105, 0.22) 0%, rgba(37, 99, 235, 0.18) 55%, rgba(147, 51, 234, 0.16) 100%)",
            clipPath:
              "polygon(73.6% 51.7%, 91.7% 11.8%, 100% 46.4%, 97.4% 82.2%, 92.5% 84.9%, 75.7% 64%, 55.3% 47.5%, 46.5% 49.4%, 45% 62.9%, 50.3% 87.2%, 21.3% 64.1%, 0.1% 100%, 5.4% 51.1%, 21.4% 63.9%, 58.9% 0.2%, 73.6% 51.7%)",
          }}
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl items-center px-6 py-14 sm:py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl shrink-0 lg:mx-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <Link href="/pricing" className="inline-flex space-x-6">
              <span className="rounded-full bg-accent-muted px-3 py-1 text-sm/6 font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
                Now in public beta
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-text-secondary">
                <span>Founding discount available</span>
                <ChevronRight aria-hidden="true" className="size-5 text-text-tertiary" />
              </span>
            </Link>
          </div>

          <h1 className="mt-10 text-pretty text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">
            {HERO_HEADLINE}
          </h1>

          <p className="mt-8 text-pretty text-lg font-medium text-text-secondary sm:text-xl/8">
            {HERO_SUBHEADLINE}
          </p>

          <div className="mt-10 flex items-center gap-x-6">
            <Link
              href={signupHref}
              className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm shadow-[0_2px_16px_rgba(5,150,105,0.2)] hover:bg-[var(--accent-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_primary",
                  cta_label: "Start Free Trial",
                  cta_destination: signupHref,
                });
              }}
            >
              Start Free Trial
            </Link>

            <Link
              href="#how-it-works"
              className="text-sm/6 font-semibold text-foreground transition-colors hover:text-primary"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_secondary",
                  cta_label: "See It In Action",
                  cta_destination: "#how-it-works",
                });
              }}
            >
              See It In Action <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-secondary">
            <span>No credit card required</span>
            <span className="hidden text-text-tertiary/40 sm:inline">|</span>
            <span>14-day free trial</span>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-24">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 shadow-xl">
              <Image
                src="/hero-workflow-screenshot.png"
                alt="Autoblogwriter workflow showing draft editor, SEO metadata/schema validation, and publish scheduling"
                width={2560}
                height={1440}
                priority
                className="w-[76rem] max-w-full rounded-md border border-border bg-surface-2 ring-1 ring-border"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
