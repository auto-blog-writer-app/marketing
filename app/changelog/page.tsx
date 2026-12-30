import { CloseBand } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { DOCS_URL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.changesTitle"),
  description: copy("meta.routes.changesDescription"),
  path: "/changelog",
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
    summary: "Strengthened metadata and schema defaults.",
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
    summary: copy("changes.history.sitemap"),
    added: [
      "Publish-triggered sitemap delta updates per affected content route.",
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
    ],
    fixed: [
      "Inconsistent naming between marketing pages and docs sections.",
      "Broken cross-links between architecture explanations and implementation docs.",
    ],
  },
];

const closeLinks = [
  { href: "/architecture", label: copy("dev.routes.architecture") },
  { href: DOCS_URL, label: copy("footer.links.docs") },
  { href: "/pricing", label: copy("nav.bar.pricing") },
];

function ChangeGroup({ title, items }: { title: "Added" | "Improved" | "Fixed"; items: string[] }) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div className="mt-8">
      <h3 className="type-label">{title}</h3>
      <ul className="type-body mt-2 list-disc space-y-1.5 pl-5 text-text-secondary marker:text-[var(--input)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function ChangelogPage() {
  return (
    <PageShell>
      <PageHero
        title="Product updates and release notes"
        lead={copy("changes.history.lead")}
      />

      <Section className="lg:pt-24">
        {changelogEntries.map((entry) => (
          <article key={entry.version} className="grid gap-x-16 gap-y-5 border-t border-border py-10 lg:grid-cols-[4fr_8fr] lg:py-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Heading level={2} className="lg:text-[2.5rem]">
                {entry.version}
              </Heading>
              <p className="type-small mt-1.5 text-text-tertiary">{entry.date}</p>
            </div>
            <div className="min-w-0">
              <p className="type-h3 text-pretty">{entry.summary}</p>
              <ChangeGroup title="Added" items={entry.added} />
              <ChangeGroup title="Improved" items={entry.improved} />
              <ChangeGroup title="Fixed" items={entry.fixed} />
            </div>
          </article>
        ))}
      </Section>

      <CloseBand>
        <p className="type-h2 max-w-[26ch] lg:text-[2.75rem]">
          {copy("changes.history.close")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {closeLinks.map((link) => (
            <TrackedLink key={link.href} href={link.href} section="changelog" className="btn-outline">
              {link.label}
            </TrackedLink>
          ))}
        </div>
      </CloseBand>
    </PageShell>
  );
}
