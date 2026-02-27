import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntegrationsPage } from "@/components/IntegrationsPage";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: "Integrations | AutoBlogWriter",
  description:
    "Connect AutoBlogWriter to CMS platforms and modern app stacks with API-first publishing integrations.",
  path: "/integrations",
});

export default function IntegrationsPageRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <IntegrationsPage />
      <Footer />
    </div>
  );
}
