import Link from "next/link";
import {
  CodeBracketIcon,
  CheckBadgeIcon,
  DocumentMagnifyingGlassIcon,
  LinkIcon,
  MapIcon,
  BeakerIcon,
} from "@heroicons/react/24/outline";
import { ArrowRightIcon } from "@heroicons/react/20/solid";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Free SEO Tools for Next.js & React Developers | AutoBlogWriter";
const description =
  "Free developer tools for Next.js and React SEO — validate JSON-LD schema, check metadata, generate sitemaps, and more. No account needed.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/tools",
  type: "website",
});

const tools = [
  {
    name: "JSON-LD Schema Validator",
    description:
      "Paste your structured data and instantly check for missing required fields, rich result eligibility, and common schema.org mistakes.",
    href: "/tools/schema-validator",
    icon: CheckBadgeIcon,
    badge: "Live",
    badgeColor: "bg-green-100 text-green-700",
    highlights: ["Article, BlogPosting, FAQPage, SoftwareApplication", "Rich result eligibility check", "0–100 completeness score"],
  },
  {
    name: "Metadata Tag Checker",
    description:
      "Inspect any URL's title, description, Open Graph, Twitter card, and canonical tags — and get actionable fixes instantly.",
    href: "/tools/metadata-checker",
    icon: DocumentMagnifyingGlassIcon,
    badge: "Coming soon",
    badgeColor: "bg-gray-100 text-gray-500",
    highlights: ["OG and Twitter card preview", "Canonical tag validation", "Character length warnings"],
  },
  {
    name: "Sitemap Generator",
    description:
      "Generate a valid XML sitemap from a list of URLs, with configurable priorities, change frequencies, and lastmod timestamps.",
    href: "/tools/sitemap-generator",
    icon: MapIcon,
    badge: "Coming soon",
    badgeColor: "bg-gray-100 text-gray-500",
    highlights: ["Next.js sitemap.ts output", "XML and JSON formats", "Priority and changeFreq control"],
  },
  {
    name: "Internal Link Auditor",
    description:
      "Paste your sitemap or a list of URLs and identify orphan pages, link distribution, and internal linking gaps.",
    href: "/tools/internal-link-auditor",
    icon: LinkIcon,
    badge: "Coming soon",
    badgeColor: "bg-gray-100 text-gray-500",
    highlights: ["Orphan page detection", "Link equity distribution", "Anchor text analysis"],
  },
  {
    name: "Next.js Metadata API Generator",
    description:
      "Fill in a form and get a ready-to-paste generateMetadata function with Open Graph, Twitter, canonical, and robots fields.",
    href: "/tools/metadata-generator",
    icon: CodeBracketIcon,
    badge: "Coming soon",
    badgeColor: "bg-gray-100 text-gray-500",
    highlights: ["App Router and Pages Router", "TypeScript output", "Copy-paste ready"],
  },
  {
    name: "AI Content Readiness Score",
    description:
      "Paste a blog post and get a score on how well it signals E-E-A-T, structure, and AI citation readiness.",
    href: "/tools/content-readiness",
    icon: BeakerIcon,
    badge: "Coming soon",
    badgeColor: "bg-gray-100 text-gray-500",
    highlights: ["E-E-A-T signal check", "Heading structure analysis", "AI citation readiness"],
  },
];

const useCases = [
  {
    label: "Before you publish",
    description: "Validate schema, check metadata lengths, and confirm canonicals before a post goes live.",
  },
  {
    label: "During a site audit",
    description: "Identify orphan pages, missing structured data, and internal linking gaps across your blog.",
  },
  {
    label: "When integrating AutoBlogWriter",
    description: "Confirm that generated posts come out with valid schema and correct metadata automatically.",
  },
];

export default function ToolsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>

        {/* ── Hero ── */}
        <div className="relative overflow-hidden border-b border-gray-100">
          {/* Dot grid */}
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />
          {/* Green glow */}
          <div
            aria-hidden="true"
            className="absolute -z-10 pointer-events-none top-0 left-1/2 -translate-x-1/2"
            style={{
              width: "60%",
              height: "100%",
              background: "radial-gradient(ellipse at 50% 0%, rgba(5,150,105,0.07) 0%, transparent 70%)",
            }}
          />

          <div className="mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-8 text-center">
            <span className="inline-flex items-center rounded-full bg-accent-muted px-3 py-1 text-sm font-semibold text-text-secondary ring-1 ring-inset ring-[var(--border-accent)] mb-6">
              Free Developer Tools
            </span>
            <h1 className="text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl text-pretty">
              SEO tools built for<br />
              <span className="text-primary">React and Next.js</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
              Validate schema, check metadata, audit internal links, and generate Next.js SEO code — free, no account needed.
              Built by the team behind AutoBlogWriter.
            </p>
            <p className="mt-4 text-sm text-gray-400">
              More tools shipping every month. Want to suggest one?{" "}
              <Link href="/contact" className="text-primary hover:underline">
                Let us know →
              </Link>
            </p>
          </div>
        </div>

        {/* ── Tools grid ── */}
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => {
              const isLive = tool.badge === "Live";
              const Card = (
                <div
                  className={`group relative flex flex-col rounded-2xl border p-6 transition-all duration-200 h-full ${
                    isLive
                      ? "border-gray-200 bg-white hover:border-primary/40 hover:shadow-md cursor-pointer"
                      : "border-gray-100 bg-gray-50/50 cursor-default"
                  }`}
                >
                  {/* Icon + badge */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`inline-flex rounded-xl p-2.5 ${isLive ? "bg-primary/10" : "bg-gray-100"}`}>
                      <tool.icon className={`size-5 ${isLive ? "text-primary" : "text-gray-400"}`} />
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${tool.badgeColor}`}>
                      {tool.badge}
                    </span>
                  </div>

                  {/* Content */}
                  <h2 className={`text-base font-semibold mb-2 ${isLive ? "text-gray-900 group-hover:text-primary transition-colors" : "text-gray-400"}`}>
                    {tool.name}
                  </h2>
                  <p className={`text-sm leading-relaxed mb-4 flex-1 ${isLive ? "text-gray-600" : "text-gray-400"}`}>
                    {tool.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-5">
                    {tool.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs">
                        <span className={`size-1.5 rounded-full shrink-0 ${isLive ? "bg-primary" : "bg-gray-300"}`} />
                        <span className={isLive ? "text-gray-500" : "text-gray-400"}>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  {isLive ? (
                    <div className="flex items-center gap-1 text-sm font-semibold text-primary">
                      Open tool
                      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  ) : (
                    <p className="text-xs text-gray-400">Coming soon</p>
                  )}
                </div>
              );

              return isLive ? (
                <Link key={tool.name} href={tool.href} className="flex">
                  {Card}
                </Link>
              ) : (
                <div key={tool.name} className="flex">
                  {Card}
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Use cases ── */}
        <div className="border-t border-gray-100 bg-gray-50/60">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 mb-10">When to use these tools</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {useCases.map((uc) => (
                <div key={uc.label} className="rounded-xl border border-gray-200 bg-white p-6">
                  <div className="size-2 rounded-full bg-primary mb-4" />
                  <p className="text-sm font-semibold text-gray-900 mb-2">{uc.label}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{uc.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── CTA banner ── */}
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="rounded-2xl border border-gray-200 bg-white px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            style={{
              backgroundImage: "radial-gradient(circle at 80% 50%, rgba(5,150,105,0.05) 0%, transparent 60%)",
            }}
          >
            <div>
              <p className="text-lg font-semibold text-gray-900">Want schema generated and validated automatically?</p>
              <p className="text-sm text-gray-500 mt-1">
                AutoBlogWriter enforces valid JSON-LD, metadata, and sitemaps on every post — no manual checking needed.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="https://docs.autoblogwriter.app/"
                className="inline-flex h-10 items-center justify-center rounded-lg border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors"
              >
                View Docs
              </Link>
              <Link
                href="https://app.autoblogwriter.app/signup"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-sm hover:bg-primary/90 transition-colors"
              >
                Start Free Trial
              </Link>
            </div>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}