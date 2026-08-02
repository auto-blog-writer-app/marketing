"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle, Sparkles, Layers, Terminal } from "lucide-react";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { fadeInUp, staggerContainer, viewportConfig } from "@/lib/animations";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const availableIntegrations = [
  {
    name: "AI Agents",
    icon: "terminal", // Special flag for the gradient terminal icon
    description:
      "Install the AutoBlogWriter CLI as a native skill for Cursor, Clade, or Copilot. Command your agents to leverage our API and orchestrate entire end-to-end content pipelines right from your IDE.",
    docsUrl: "https://docs.autoblogwriter.app/docs/getting-started/cli-and-agent-skill",
    highlights: [
      "Drop-in /skill integration for coding agents",
      "Orchestrate complex content pipelines via API",
      "Deterministic JSON outputs for deep chaining",
    ],
  },
  {
    name: "WordPress",
    icon: "/WordPress_blue_logo.svg.png",
    description:
      "Publish drafts and scheduled posts directly to WordPress with SEO metadata and schema enforced automatically.",
    docsUrl: "https://docs.autoblogwriter.app/docs/integrations/wordpress",
    highlights: [
      "One-click connection with publishing roles",
      "Scheduled posts + drafts synced from AutoBlogWriter",
      "Metadata, schema, and canonical rules enforced",
    ],
  },
  {
    name: "Shopify",
    icon: "/shopify-bag-icon-symbol-logo-701751695132537nenecmhs0u.png",
    description:
      "Publish blog posts to Shopify with client credentials and consistent SEO defaults.",
    docsUrl: "https://docs.autoblogwriter.app/docs/integrations/shopify",
    highlights: [
      "Secure client credentials auth (no manual token refresh)",
      "Drafts and scheduled posts supported",
      "Hero images included when available",
    ],
  },
];

const comingSoon = [
  {
    name: "Webflow",
    detail: "CMS sync for landing pages and editorial workflows.",
  },
  {
    name: "Wix",
    detail: "Simplified publishing with metadata and sitemap updates.",
  },
  {
    name: "Framer",
    detail: "Lightweight publishing for modern component stacks.",
  },
];

const frameworkSupport = [
  "Next.js",
  "React",
  "Remix",
  "Vite",
  "Astro",
  "+ More",
];

export function IntegrationsPage() {
  return (
    <main>
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(ellipse at top, rgba(5,150,105,0.08) 0%, rgba(37,99,235,0.04) 40%, transparent 70%)",
          }}
        />
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="max-w-3xl"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <motion.p
              variants={fadeInUp}
              className="text-sm font-medium text-primary mb-3 tracking-wide uppercase"
            >
              Integrations
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              className="font-display text-4xl font-bold sm:text-5xl md:text-6xl text-balance text-foreground"
            >
              Integrate with any stack.{" "}
              <span className="gradient-text">From CMS platforms to AI agents.</span>
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-6 text-lg leading-8 text-text-secondary"
            >
              AutoBlogWriter plugs into your existing workflow, whether you're orchestrating pipelines via the CLI,
              shipping through modern web apps, or publishing directly to CMS platforms like WordPress and Shopify.
            </motion.p>
            <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-3">
              <Button variant="accent" size="lg" asChild>
                <Link
                  href="https://docs.autoblogwriter.app/docs/integrations"
                  onClick={() => {
                    trackMarketingEvent("marketing_docs_clicked", {
                      section: "integrations_hero",
                      position: "integrations_hero",
                      cta_label: "Read integration docs",
                      cta_destination: "https://docs.autoblogwriter.app/docs/integrations",
                    });
                  }}
                >
                  Read integration docs
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="ghost-dark" size="lg" asChild>
                <Link
                  href="/contact"
                  onClick={() => {
                    trackMarketingEvent("marketing_cta_clicked", {
                      section: "integrations_hero",
                      position: "integrations_hero",
                      cta_label: "Request an integration",
                      cta_destination: "/contact",
                    });
                  }}
                >
                  Request an integration
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 bg-surface-1">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
          >
            <div>
              <motion.p
                variants={fadeInUp}
                className="text-sm font-medium text-primary mb-2 tracking-wide uppercase"
              >
                Available now
              </motion.p>
              <motion.h2
                variants={fadeInUp}
                className="font-display text-3xl font-bold sm:text-4xl text-foreground"
              >
                Launch on proven infrastructure.
              </motion.h2>
              <motion.p variants={fadeInUp} className="mt-3 text-lg text-text-secondary">
                Go live on WordPress or Shopify, or plug into your app stack through framework-friendly APIs.
              </motion.p>
            </div>
            <motion.div
              variants={fadeInUp}
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-text-tertiary"
            >
              <Layers className="h-4 w-4" />
              CMS + app-ready
            </motion.div>
          </motion.div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {availableIntegrations.map((integration) => (
              <motion.div
                key={integration.name}
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportConfig}
                className="rounded-2xl border border-border bg-background p-8 shadow-[0_4px_40px_rgba(0,0,0,0.06)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 overflow-hidden">
                      {integration.icon === "terminal" ? (
                        <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center">
                          <Terminal className="size-5 text-white" />
                        </div>
                      ) : (
                        <Image
                          src={integration.icon}
                          alt={integration.name}
                          width={32}
                          height={32}
                          className="h-8 w-8 object-contain"
                        />
                      )}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
                        Integration
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-foreground">
                        {integration.name}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Available
                  </span>
                </div>
                <p className="mt-4 text-text-secondary">{integration.description}</p>
                <ul className="mt-6 space-y-3">
                  {integration.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-primary" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button variant="accent" size="sm" asChild>
                    <Link
                      href={integration.docsUrl}
                      onClick={() => {
                        trackMarketingEvent("marketing_docs_clicked", {
                          section: "integrations_available",
                          position: "integrations_available",
                          cta_label: `${integration.name} docs`,
                          cta_destination: integration.docsUrl,
                        });
                      }}
                    >
                      {integration.name} docs
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" asChild>
                    <Link
                      href="/contact"
                      onClick={() => {
                        trackMarketingEvent("marketing_cta_clicked", {
                          section: "integrations_available",
                          position: "integrations_available",
                          cta_label: "Talk to product",
                          cta_destination: "/contact",
                        });
                      }}
                    >
                      Talk to product
                    </Link>
                  </Button>
                </div>
              </motion.div>
            ))}

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="rounded-2xl border border-border bg-background p-8 shadow-[0_4px_40px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Layers className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
                    Framework support
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
                    SSR and SPA app stacks
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-text-secondary">
                Building outside a traditional CMS? AutoBlogWriter works with API-first workflows
                across modern frontend frameworks.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {frameworkSupport.map((framework) => (
                  <span
                    key={framework}
                    className="rounded-full border border-border bg-surface-2 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-text-secondary"
                  >
                    {framework}
                  </span>
                ))}
              </div>
              <div className="mt-6">
                <Button variant="outline" size="sm" asChild>
                  <Link
                    href="https://docs.autoblogwriter.app/"
                    onClick={() => {
                      trackMarketingEvent("marketing_docs_clicked", {
                        section: "integrations_framework_support",
                        position: "integrations_framework_support",
                        cta_label: "Framework docs",
                        cta_destination: "https://docs.autoblogwriter.app/",
                      });
                    }}
                  >
                    Framework docs
                  </Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
              className="rounded-2xl border border-border bg-background p-8 shadow-[0_4px_40px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-tertiary">
                    Coming soon
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
                    Next up: your stack.
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-text-secondary">
                We are actively building the next integrations and prioritizing based on demand.
              </p>
              <div className="mt-6 space-y-3">
                {comingSoon.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-foreground">{item.name}</p>
                      <p className="text-sm text-text-tertiary">{item.detail}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-text-tertiary">
                      Soon
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Button variant="ghost-dark" size="sm" asChild>
                  <Link
                    href="/contact"
                    onClick={() => {
                      trackMarketingEvent("marketing_cta_clicked", {
                        section: "integrations_coming_soon",
                        position: "integrations_coming_soon",
                        cta_label: "Prioritize an integration",
                        cta_destination: "/contact",
                      });
                    }}
                  >
                    Prioritize an integration
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative rounded-3xl bg-surface-2 border border-border p-10 md:p-14 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(5,150,105,0.08)_0%,_transparent_70%)] pointer-events-none" />
            <motion.div
              className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={viewportConfig}
            >
              <div>
                <motion.h3
                  variants={fadeInUp}
                  className="font-display text-3xl font-bold text-foreground"
                >
                  Need a connector that is not listed?
                </motion.h3>
                <motion.p variants={fadeInUp} className="mt-3 text-text-secondary max-w-xl">
                  Tell us what you run on and we will map out the integration path together.
                </motion.p>
              </div>
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3">
                <Button variant="accent" size="lg" asChild>
                  <Link
                    href="/contact"
                    onClick={() => {
                      trackMarketingEvent("marketing_cta_clicked", {
                        section: "integrations_cta",
                        position: "integrations_cta",
                        cta_label: "Talk to product",
                        cta_destination: "/contact",
                      });
                    }}
                  >
                    Talk to product
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link
                    href="https://docs.autoblogwriter.app/docs/integrations"
                    onClick={() => {
                      trackMarketingEvent("marketing_docs_clicked", {
                        section: "integrations_cta",
                        position: "integrations_cta",
                        cta_label: "Integration docs",
                        cta_destination: "https://docs.autoblogwriter.app/docs/integrations",
                      });
                    }}
                  >
                    Integration docs
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
