import { Navbar } from "@/components/Navbar";
import { Pricing } from "@/components/Pricing";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { softwareApplicationSchema } from "@/lib/structured-data";

const title = "Pricing | AutoBlogWriter";
const description =
  "Compare plans for AutoBlogWriter's developer-focused content platform with API publishing, metadata automation, and SEO workflow reliability.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareApplicationSchema),
        }}
      />
      <Navbar />
      <main>
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
