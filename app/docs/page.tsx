import { PlaceholderPage } from "@/components/PlaceholderPage";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Docs | AutoBlogWriter",
  description:
    "Read API and SDK docs for integrating AutoBlogWriter into your app stack with production-ready publishing workflows.",
  path: "/docs",
});

export default function DocsPage() {
  return (
    <PlaceholderPage
      eyebrow="Docs"
      title="Developer Documentation"
      description="Implementation guides, API references, and operational playbooks for shipping AutoBlogWriter in production."
    />
  );
}
