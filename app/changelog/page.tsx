import Link from "next/link";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Changelog | AutoBlogWriter",
  description:
    "Track AutoBlogWriter release notes across CLI and skill launches, SDK updates, publishing reliability, sitemap freshness, and indexing performance.",
  path: "/changelog",
  type: "article",
});

type ChangelogEntry = {
  version: string;
  date: string;
  summary: string;
  added: string[];
  improved: string[];
  fixed: string[];
};

const changelogEntries: ChangelogEntry[] = [
  {
    version: "v0.9.7",
    date: "February 28, 2026",
    summary:
      "Launched the AutoBlogWriter CLI and the agentic Skill for end-to-end workflow automation from terminal and agent environments.",
    added: [
      "Global CLI package (`@autoblogwriter/cli`) with auth, workspace, integrations, ideas, posts, and workflow run commands.",
      "Hosted agentic Skill with optimized command contract for AutoBlogWriter operations in agent workflows.",
    ],
    improved: [
      "Default machine-readable JSON responses across commands for scripting and automation reliability.",
      "Deterministic payload execution patterns with `--json-file` and `--inline` options for generation, scheduling, publishing, and run specs.",
    ],
    fixed: [
      "Inconsistent workflow command usage in docs and examples by standardizing on `--file` and `--inline` inputs.",
      "Setup friction for first-time CLI users with clearer key resolution order and browser-based login guidance.",
    ],
  },
  {
    version: "v0.9.6",
    date: "February 24, 2026",
    summary:
      "Improved publish reliability and faster route freshness after live updates.",
    added: [
      "Event-level publish telemetry to trace draft -> published -> indexed transitions.",
      "Workspace-level publish status indicators for multi-product pipelines.",
    ],
    improved: [
      "Post-publish revalidation timing for blog index and post routes.",
      "Recovery behavior for delayed webhook callbacks after scheduled jobs.",
    ],
    fixed: [
      "Occasional delay where new post URLs were visible in sitemap before route freshness completed.",
      "Edge case where retrying a scheduled publish could skip analytics event emission.",
    ],
  },
  {
    version: "v0.9.5",
    date: "February 10, 2026",
    summary:
      "Expanded internal linking quality checks before scheduled publish windows.",
    added: [
      "Pre-publish related-post discovery to inject valid internal links automatically.",
      "Minimum internal-link validation so scheduled posts do not ship with empty link sections.",
    ],
    improved: [
      "Anchor-text selection for related links to better match search intent.",
      "Cross-post relevance scoring for long-tail topic clusters.",
    ],
    fixed: [
      "False-positive related-post matches on similarly named but semantically different articles.",
      "Link deduplication issue when multiple suggestions resolved to the same URL.",
    ],
  },
  {
    version: "v0.9.4",
    date: "January 28, 2026",
    summary:
      "Released context crawl refresh controls to keep generation context up to date.",
    added: [
      "Manual context refresh action for post-launch product and copy updates.",
      "Crawl state snapshot metadata for quick verification of source freshness.",
    ],
    improved: [
      "Context extraction stability for mixed docs + marketing page inputs.",
      "Coverage of product terminology and feature naming changes.",
    ],
    fixed: [
      "Intermittent crawl skips on pages with deeply nested heading structures.",
      "Outdated context reuse in rare cases after rapid sequential updates.",
    ],
  },
  {
    version: "v0.9.3",
    date: "January 14, 2026",
    summary:
      "Strengthened metadata/schema defaults for safer indexing-ready publishes.",
    added: [
      "Additional schema validation checks before publish completion.",
      "Canonical normalization pass for edge-case URL formatting differences.",
    ],
    improved: [
      "Consistency of generated title/description pair quality across long-form posts.",
      "Open Graph and Twitter card fallback behavior for missing media assets.",
    ],
    fixed: [
      "Rare mismatch between generated canonical and scheduled slug updates.",
      "Schema field omission when post intro blocks were edited late in workflow.",
    ],
  },
  {
    version: "v0.9.2",
    date: "December 30, 2025",
    summary:
      "Refined sitemap regeneration and indexing signal flow for faster discovery.",
    added: [
      "Publish-triggered sitemap delta updates per affected content route.",
      "Optional indexing notification hook support after sitemap updates.",
    ],
    improved: [
      "Sitemap update latency under concurrent publish operations.",
      "Sitemap rebuild resilience for multi-workspace environments.",
    ],
    fixed: [
      "Duplicate sitemap node emission in a narrow retry race condition.",
      "Missed sitemap refresh on back-to-back scheduled publish batches.",
    ],
  },
  {
    version: "v0.9.1",
    date: "December 11, 2025",
    summary:
      "Unified SDK messaging and docs for React + SSR framework workflows.",
    added: [
      "Framework-neutral docs guidance for React SSR integrations.",
      "Clearer implementation references for publish, revalidate, and sitemap flows.",
    ],
    improved: [
      "Developer onboarding copy around content lifecycle automation.",
      "Docs IA for quicker path from setup to first live indexed post.",
    ],
    fixed: [
      "Inconsistent naming between marketing pages and docs sections.",
      "Broken cross-links between architecture explanations and implementation docs.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="bg-white pb-20">
        <section className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-base/7 font-semibold text-primary">Changelog</p>
            <h1 className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Product updates and release notes
            </h1>
            <p className="mt-6 text-base/7 text-gray-700">
              We ship continuous improvements across the CLI, agentic skill, SDK, publishing reliability, indexing
              readiness, and SEO workflow automation. Each release summarizes what was <strong>Added</strong>,{" "}
              <strong>Improved</strong>, and{" "}
              <strong>Fixed</strong>.
            </p>
          </div>
        </section>

        <section className="mx-auto mt-14 max-w-7xl px-6 lg:px-8">
          <div className="relative">
            <div className="absolute bottom-0 left-3 top-0 hidden w-px bg-gray-200 md:block" />
            <div className="space-y-8">
              {changelogEntries.map((entry) => (
                <article key={entry.version} className="relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:pl-10">
                  <div className="absolute left-0 top-7 hidden h-2.5 w-2.5 -translate-x-[0.36rem] rounded-full bg-primary md:block" />
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-700">
                      {entry.version}
                    </p>
                    <p className="text-sm text-gray-500">{entry.date}</p>
                  </div>
                  <p className="mt-4 text-base/7 text-gray-700">{entry.summary}</p>

                  <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900">Added</h2>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm/6 text-gray-600">
                        {entry.added.map((item) => (
                          <li key={`${entry.version}-added-${item}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900">Improved</h2>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm/6 text-gray-600">
                        {entry.improved.map((item) => (
                          <li key={`${entry.version}-improved-${item}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold text-gray-900">Fixed</h2>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm/6 text-gray-600">
                        {entry.fixed.map((item) => (
                          <li key={`${entry.version}-fixed-${item}`}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--border-accent)] bg-emerald-50/50 p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Want implementation details?
            </h2>
            <p className="mt-4 max-w-3xl text-base/7 text-gray-700">
              Dive into the architecture flow and SDK docs to see exactly how publishing, revalidation, sitemap
              regeneration, and indexing signals are orchestrated.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="accent" asChild>
                <Link href="/architecture">View Architecture</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="https://docs.autoblogwriter.app/" target="_blank">
                  Read SDK Docs
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
