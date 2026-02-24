"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, TrendingUp, Hash, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getSignupUrl } from "@/lib/links";

const HERO_SUBHEADLINE =
  "Modern search rewards structured, authoritative content published consistently. Autoblogwriter automates the schema, metadata, and internal linking that win rankings and earn AI citations across Next.js, WordPress, and Shopify.";

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const contentVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

const imageVariants = {
  hidden: { opacity: 0, x: 48, scale: 0.97 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.85, delay: 0.25, ease: EASE_OUT_EXPO },
  },
};

const metrics = [
  {
    icon: TrendingUp,
    value: "+847%",
    label: "organic traffic",
    iconColor: "text-primary",
    iconBg: "bg-[rgba(5,150,105,0.1)]",
    ring: "ring-[var(--border-accent)]",
    delay: 0.85,
    style: { top: "8%", left: "-72px" } as React.CSSProperties,
  },
  {
    icon: Hash,
    value: "#1",
    label: "Google ranking",
    iconColor: "text-primary",
    iconBg: "bg-[rgba(5,150,105,0.1)]",
    ring: "ring-[var(--border-accent)]",
    delay: 1.05,
    style: { top: "22%", right: "-56px" } as React.CSSProperties,
  },
  {
    icon: Sparkles,
    value: "Cited",
    label: "in ChatGPT",
    iconColor: "text-[#2563EB]",
    iconBg: "bg-[rgba(37,99,235,0.1)]",
    ring: "ring-[rgba(37,99,235,0.3)]",
    delay: 1.25,
    style: { bottom: "14%", right: "-44px" } as React.CSSProperties,
  },
];

function MetricBadge({
  icon: Icon,
  value,
  label,
  iconColor,
  iconBg,
  ring,
  delay,
  style,
}: {
  icon: React.ElementType;
  value: string;
  label: string;
  iconColor: string;
  iconBg: string;
  ring: string;
  delay: number;
  style: React.CSSProperties;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.82, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay,
        type: "spring",
        stiffness: 280,
        damping: 22,
      }}
      style={style}
      className={`absolute flex items-center gap-2.5 rounded-xl bg-white/92 px-3.5 py-2.5 shadow-[0_4px_24px_rgba(0,0,0,0.08),0_1px_3px_rgba(0,0,0,0.06)] ring-1 backdrop-blur-sm ${ring}`}
    >
      <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${iconBg}`}>
        <Icon className={`h-3.5 w-3.5 ${iconColor}`} />
      </div>
      <div>
        <p className={`text-sm font-bold leading-none tracking-tight ${iconColor}`}>{value}</p>
        <p className="mt-1 text-[11px] font-medium leading-none text-text-tertiary">{label}</p>
      </div>
    </motion.div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path
        d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z"
        fill="#4285F4"
      />
      <path
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"
        fill="#34A853"
      />
      <path
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"
        fill="#FBBC05"
      />
      <path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"
        fill="#EA4335"
      />
    </svg>
  );
}

export function Hero() {
  const signupHref = getSignupUrl();
  const googleAuthUrl = new URL(signupHref);
  googleAuthUrl.searchParams.set("google", "true");
  const googleAuthHref = googleAuthUrl.toString();

  return (
    <section className="relative isolate min-h-screen overflow-x-hidden bg-background">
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

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col items-center px-6 py-14 sm:py-16 lg:flex-row lg:px-8 lg:py-20">
        {/* ── Left: content ── */}
        <motion.div
          className="mx-auto w-full max-w-2xl shrink-0 lg:mx-0 lg:w-auto lg:pt-8"
          variants={contentVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mt-24 sm:mt-32 lg:mt-16">
            <Link href="/pricing" className="inline-flex flex-wrap items-center gap-x-6 gap-y-2 max-w-full">
              <span className="rounded-full bg-accent-muted px-3 py-1 text-sm/6 font-semibold text-primary ring-1 ring-inset ring-[var(--border-accent)]">
                Now in public beta
              </span>
              <span className="inline-flex items-center space-x-2 text-sm/6 font-medium text-text-secondary">
                <span>Google rankings + AI citations</span>
                <ChevronRight aria-hidden="true" className="size-5 text-text-tertiary" />
              </span>
            </Link>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-10 text-pretty text-5xl font-semibold tracking-tight text-foreground sm:text-7xl"
          >
            Own your search visibility.
            <br />
            <span className="gradient-text">Across Google and AI.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-pretty text-lg font-medium text-text-secondary sm:text-xl/8"
          >
            {HERO_SUBHEADLINE}
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            {/* Google OAuth */}
            <Link
              href={googleAuthHref}
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-lg border border-border bg-surface-2 px-5 text-sm font-semibold text-foreground shadow-sm transition-colors hover:bg-surface-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_google",
                  cta_label: "Continue with Google",
                  cta_destination: googleAuthHref,
                });
              }}
            >
              <GoogleIcon />
              Continue with Google
            </Link>

            {/* Free signup */}
            <Link
              href={signupHref}
              className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-[0_2px_16px_rgba(5,150,105,0.2)] transition-colors hover:bg-(--accent-hover) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "hero",
                  position: "hero_primary",
                  cta_label: "Start for free",
                  cta_destination: signupHref,
                });
              }}
            >
              Start for free
            </Link>
          </motion.div>

          <motion.p variants={itemVariants} className="mt-4 text-xs font-medium text-text-tertiary">
            3 day free trial • no credit card required
          </motion.p>
        </motion.div>

        {/* ── Right: screenshot + floating badges ── */}
        <motion.div
          className="mx-auto mt-16 flex w-full max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:w-auto lg:max-w-none lg:flex-none xl:ml-24"
          variants={imageVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="relative w-full max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            {/* Floating metric badges — desktop only */}
            <div className="hidden lg:block">
              {metrics.map((m, i) => (
                <MetricBadge
                  key={i}
                  icon={m.icon}
                  value={m.value}
                  label={m.label}
                  iconColor={m.iconColor}
                  iconBg={m.iconBg}
                  ring={m.ring}
                  delay={m.delay}
                  style={m.style}
                />
              ))}
            </div>

            {/* Screenshot */}
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4 shadow-xl">
              <Image
                src="/hero-workflow-screenshot.png"
                alt="Autoblogwriter workflow showing draft editor, SEO metadata/schema validation, and publish scheduling"
                width={2560}
                height={1440}
                priority
                className="w-full max-w-[76rem] rounded-md border border-border bg-surface-2 ring-1 ring-border"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
