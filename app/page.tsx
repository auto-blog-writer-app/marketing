import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoCloud } from "@/components/LogoCloud";
import { LandingProof } from "@/components/LandingProof";
import { FirstPost } from "@/components/FirstPost";
import { SDKShowcase } from "@/components/SDKShowcase";
import { Footer } from "@/components/Footer";
import { PricingTeaser } from "@/components/PricingTeaser";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "AutoBlogWriter | API-First Blog Platform for Developer Teams";

const description =
  "AutoBlogWriter is the API and SDK platform for developer-led content operations. Generate posts, enforce metadata and schema, and publish through reliable workflows that keep indexing signals fresh.";

export const metadata = buildPageMetadata({ title, description, path: "/" });

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AutoBlogWriter",
  url: "https://autoblogwriter.app",
  description,
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@autoblogwriter.app",
    contactType: "customer support",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AutoBlogWriter",
  url: "https://autoblogwriter.app",
  description,
};

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AutoBlogWriter",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://autoblogwriter.app",
  description,
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  featureList: [
    "Automated SEO workflow enforcement",
    "Structured metadata and schema generation",
    "Programmatic content scheduling",
    "Managed content layer for modern app stacks",
    "Multi-workspace content pipelines",
    "Publishing automation with deployment hooks",
  ],
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            organizationSchema,
            websiteSchema,
            softwareApplicationSchema,
          ]),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <LandingProof />
        <SDKShowcase />
        <PricingTeaser />
      </main>
      <Footer />
    </div>
  );
}
