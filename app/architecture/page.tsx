import Link from "next/link";
import { CheckIcon } from "@heroicons/react/20/solid";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PublishFlow, SitemapFlow } from "@/components/ArchitectureFlows";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Architecture | AutoBlogWriter",
  description:
    "Understand how AutoBlogWriter's API and SDK handle content events, route revalidation, sitemap updates, and indexing-ready delivery.",
  path: "/architecture",
  type: "article",
});

const capabilities = [
  {
    name: "Framework-ready SDK",
    description:
      "Use React components and server helpers across modern SSR frameworks without rebuilding content infrastructure.",
  },
  {
    name: "Instant route freshness",
    description:
      "Publish events trigger revalidation hooks so newly published posts show up immediately on blog lists and post pages.",
  },
  {
    name: "Sitemap regeneration",
    description:
      "Each publish updates sitemap entries so crawlers can discover fresh URLs quickly and consistently.",
  },
  {
    name: "Metadata + schema by default",
    description:
      "Generate titles, descriptions, canonicals, and structured data with every draft and publish cycle.",
  },
  {
    name: "Pre-publish internal linking",
    description:
      "Before a scheduled post goes live, the SDK finds related published posts and injects valid internal links so every article ships with strong, connected site structure.",
  },
  {
    name: "Operational visibility",
    description:
      "Track state transitions from draft to indexed with event hooks your app can route to analytics and alerts.",
  },
];

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-5">
            <div className="col-span-2">
              <h1 className="text-base/7 font-semibold text-primary">Architecture</h1>
              <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
                How the SDK keeps content instant
              </p>
              <p className="mt-6 text-base/7 text-gray-700">
                AutoBlogWriter separates content operations from presentation. Your app controls rendering, while the
                SDK handles content lifecycle automation: generation, publish orchestration, route freshness, and
                sitemap/indexing signals.
              </p>
              <p className="mt-4 text-base/7 text-gray-700">
                Full implementation docs live at{" "}
                <Link
                  href="https://docs.autoblogwriter.app/"
                  target="_blank"
                  className="font-semibold text-primary hover:text-primary/80"
                >
                  docs.autoblogwriter.app
                </Link>
                .
              </p>
            </div>
            <dl className="col-span-3 grid grid-cols-1 gap-x-8 gap-y-10 text-base/7 text-gray-600 sm:grid-cols-2 lg:gap-y-16">
              {capabilities.map((capability) => (
                <div key={capability.name} className="relative pl-9">
                  <dt className="font-semibold text-gray-900">
                    <CheckIcon aria-hidden="true" className="absolute left-0 top-1 size-5 text-primary" />
                    {capability.name}
                  </dt>
                  <dd className="mt-2">{capability.description}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Publish + Revalidate Flow</h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                On publish, the SDK emits a deterministic event chain. Your app revalidates the affected pages and
                section caches so users see updates immediately.
              </p>
              <PublishFlow />
            </section>

            <section className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <h2 className="text-lg font-semibold text-gray-900">Sitemap + Indexing Flow</h2>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                The same publish event can regenerate sitemap entries and send indexing notifications so crawl
                discovery stays fast without manual ops work.
              </p>
              <SitemapFlow />
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
