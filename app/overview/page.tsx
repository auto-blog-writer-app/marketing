import Link from "next/link";
import { CheckIcon } from "@heroicons/react/20/solid";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Product Overview | AutoBlogWriter";
const description =
  "Explore the AutoBlogWriter platform for developer teams, from API-first drafting and metadata automation to publishing and indexing workflows.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/overview",
  type: "article",
});

const features = [
  {
    name: "Agentic JSON Contracts",
    description:
      "The CLI returns deterministic JSON envelopes for every command, making it trivial for AI agents to orchestrate or parse content workflows natively.",
  },
  {
    name: "Context extraction",
    description:
      "Ingest docs, product pages, and existing content to build a normalized SEO context bundle before writing.",
  },
  {
    name: "Topic + keyword planning",
    description:
      "Generate prioritized opportunities from intent clusters and content gaps so every post has clear search value.",
  },
  {
    name: "AI draft generation",
    description:
      "Create structured, long-form drafts tailored to your product positioning, audience, and technical depth.",
  },
  {
    name: "Metadata and schema",
    description:
      "Generate titles, descriptions, canonicals, and JSON-LD alongside content to stay indexing-ready by default.",
  },
  {
    name: "Related-post linking",
    description:
      "Related posts are suggested automatically and applied before scheduled publish so every article links into your site structure.",
  },
  {
    name: "Publishing workflows",
    description:
      "Run draft, scheduled, or immediate publishing through API-first workflows that fit your engineering process.",
  },
  {
    name: "Sitemap regeneration",
    description:
      "Update sitemap entries automatically after publish so crawlers discover and revisit new URLs faster.",
  },
  {
    name: "Revalidation hooks",
    description:
      "Trigger framework revalidation hooks after publish to keep SSR and static routes in sync with fresh content.",
  },
];

export default function OverviewPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-5">
            <div className="col-span-2">
              <h1 className="text-base/7 font-semibold text-primary">Everything you need</h1>
              <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                All-in-one SEO platform
              </p>
              <p className="mt-6 text-base/7 text-gray-700">
                AutoBlogWriter is an agentic SEO platform: an API, SDK, and CLI
                that generates and publishes search-optimized blog content for
                Next.js, React, Astro, Remix, WordPress, and Shopify sites. One
                agentic run researches, writes, and publishes a full post with
                an optional hero image, validated metadata, and BlogPosting
                JSON-LD schema, then triggers revalidation hooks that keep your
                sitemap and blog routes fresh. Plans start at $19/month with a
                3-day free trial.
              </p>
              <p className="mt-4 text-base/7 text-gray-700">
                It gives technical teams and autonomous agents a complete
                content operations layer, from strategy and generation to
                metadata, publishing, and indexability.
              </p>
              <p className="mt-4 text-base/7 text-gray-700">
                Need implementation details? Read the{" "}
                <Link
                  href="https://docs.autoblogwriter.app/"
                  target="_blank"
                  className="font-semibold text-primary hover:text-primary/80"
                >
                  docs
                </Link>
                .
              </p>
            </div>
            <dl className="col-span-3 grid grid-cols-1 gap-x-8 gap-y-10 text-base/7 text-gray-600 sm:grid-cols-2 lg:gap-y-16">
              {features.map((feature) => (
                <div key={feature.name} className="relative pl-9">
                  <dt className="font-semibold text-gray-900">
                    <CheckIcon aria-hidden="true" className="absolute left-0 top-1 size-5 text-primary" />
                    {feature.name}
                  </dt>
                  <dd className="mt-2">{feature.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
