import Link from "next/link";
import { CheckIcon } from "@heroicons/react/20/solid";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

import { getSignupUrl } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Use Cases | AutoBlogWriter",
  description:
    "See how founders, growth engineers, and product teams use AutoBlogWriter as API-first content infrastructure with built-in SEO reliability.",
  path: "/use-cases",
  type: "article",
});

const personas = [
  {
    title: "Bootstrapped SaaS founders",
    summary:
      "Ship product all week and still publish SEO-ready content without building a full editorial operation.",
    points: [
      "Turn product knowledge into indexed content on a fixed schedule",
      "Avoid missed weeks that stall organic growth momentum",
      "Keep content quality and metadata consistency without extra hires",
    ],
  },
  {
    title: "Lean growth teams",
    summary:
      "Scale traffic output without multiplying manual coordination between SEO, engineering, and content.",
    points: [
      "Automate topic-to-publish workflow with clear handoffs",
      "Maintain internal linking quality across growing content libraries",
      "Move faster from keyword target to measurable rankings",
    ],
  },
  {
    title: "Agencies and multi-product teams",
    summary:
      "Run multiple content pipelines while preserving account-level structure, consistency, and publishing control.",
    points: [
      "Separate workspaces and content streams per client or product",
      "Standardize publishing and indexing checks across accounts",
      "Reduce ops overhead for recurring SEO deliverables",
    ],
  },
  {
    title: "AI Agents & Autonomous Workflows",
    summary:
      "Equip your coding and strategy agents with a native content writing skill directly in the IDE.",
    points: [
      "Use the CLI as an orchestrated shell tool via Cursor or Clade",
      "Decouple generating raw assets from end-to-end CMS hosting",
      "Reliably chain multi-step JSON outputs into broader pipelines",
    ],
  },
];

const manualVsAutoblogwriter = [
  {
    manual: "Metadata and schema are often added late or skipped.",
    autoblogwriter:
      "Metadata + schema are generated and validated before publish, so every post is indexing-ready.",
  },
  {
    manual: "Sitemaps get stale because updates depend on manual deployment steps.",
    autoblogwriter:
      "Sitemap regeneration is event-driven on publish, keeping discovery signals current automatically.",
  },
  {
    manual: "Internal links are inconsistent and easy to forget during deadlines.",
    autoblogwriter:
      "Pre-publish checks find related posts and apply valid internal links before a scheduled post goes live.",
  },
  {
    manual: "Publishing cadence breaks whenever priorities shift to product work.",
    autoblogwriter:
      "Scheduled automation keeps consistent output and preserves the compounding effect of regular publishing.",
  },
  {
    manual: "Content creation is trapped in locked GUIs requiring manual clicking.",
    autoblogwriter:
      "Agentic JSON contracts mean your workflows can be orchestrated purely via code and /skill commands.",
  },
];

const outcomes = [
  "Faster discovery of new pages through fresh sitemaps and indexing signals",
  "More stable crawl coverage because technical SEO steps happen every time",
  "Higher content velocity without sacrificing structure or on-page quality",
  "Always-current writing context from refreshable site crawling, without repeated manual prompts",
  "Compounding organic traffic from consistent publishing and stronger internal links",
];

export default function UseCasesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="bg-white pb-20 pt-12">
        <section className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <p className="text-base/7 font-semibold text-primary">Use Cases</p>
            <h1 className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
              Who this benefits, and why automation wins
            </h1>
            <p className="mt-6 text-base/7 text-gray-700">
              Manual SEO workflows break at the same points: inconsistent publishing, stale sitemaps, missing internal
              links, and delayed indexing signals. AutoBlogWriter removes that fragility by enforcing the technical
              steps that actually drive long-term organic traffic.
            </p>
            <p className="mt-4 text-base/7 text-gray-700">
              It also continuously crawls your site to maintain product context, and you can refresh that context
              anytime after launches or copy updates instead of re-explaining your app in prompts.
            </p>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {personas.map((persona) => (
              <article key={persona.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
                <h2 className="text-lg font-semibold text-gray-900">{persona.title}</h2>
                <p className="mt-3 text-sm leading-6 text-gray-700">{persona.summary}</p>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-gray-600">
                  {persona.points.map((point) => (
                    <li key={point} className="flex gap-2.5 items-start">
                      <CheckIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm lg:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Manual workflow vs AutoBlogWriter
            </h2>
            <p className="mt-4 max-w-3xl text-base/7 text-gray-700">
              The biggest gain is reliability. Instead of hoping every technical step gets done, the workflow enforces
              them automatically before and after publish.
            </p>
            <div className="mt-8 overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead>
                  <tr>
                    <th className="pb-3 pr-6 text-left text-sm font-semibold text-gray-900">Manual process</th>
                    <th className="pb-3 text-left text-sm font-semibold text-gray-900">With AutoBlogWriter</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {manualVsAutoblogwriter.map((row) => (
                    <tr key={row.manual}>
                      <td className="py-4 pr-6 text-sm leading-6 text-gray-600">{row.manual}</td>
                      <td className="py-4 text-sm leading-6 text-gray-800">{row.autoblogwriter}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:items-start">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
                Why traffic compounds faster
              </h2>
              <p className="mt-4 text-base/7 text-gray-700">
                Organic growth is mostly consistency plus technical correctness over time. When publishing, sitemap
                updates, internal links, and indexing checks run as one system, results stack instead of resetting.
              </p>
              <p className="mt-4 text-base/7 text-gray-700">
                Read implementation details in the{" "}
                <Link href="/architecture" className="font-semibold text-primary hover:text-primary/80">
                  architecture overview
                </Link>{" "}
                or full{" "}
                <Link
                  href="https://docs.autoblogwriter.app/"
                  target="_blank"
                  className="font-semibold text-primary hover:text-primary/80"
                >
                  SDK docs
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-3">
              <ul className="space-y-4">
                {outcomes.map((outcome) => (
                  <li key={outcome} className="rounded-xl border border-gray-200 bg-gray-50 px-5 py-4 text-sm text-gray-700">
                    {outcome}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-20 max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--border-accent)] bg-emerald-50/50 p-8 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-tight text-gray-900 sm:text-3xl">
              Stop running SEO as a checklist
            </h2>
            <p className="mt-4 max-w-2xl text-base/7 text-gray-700">
              Treat content like infrastructure: predictable, measurable, and always current for search engines and
              users. AutoBlogWriter gives your team that operational baseline by default.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="accent" asChild>
                <Link href={getSignupUrl()}>Start Free</Link>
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
