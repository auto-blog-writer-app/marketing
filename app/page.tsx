import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoCloud } from "@/components/LogoCloud";
import { LandingProof } from "@/components/LandingProof";
import { SDKShowcase } from "@/components/SDKShowcase";
import { Footer } from "@/components/Footer";
import { PricingTeaser } from "@/components/PricingTeaser";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "AutoBlogWriter — Automate Your Blog Pipeline for React & Next.js";

const description =
  "Automate your entire blog content pipeline for React and Next.js apps. Generate SEO-optimized posts, images, and social copy — then publish with validated metadata, schema, and internal links. Starting at $19/mo.";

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
  potentialAction: {
    "@type": "SearchAction",
    target: "https://autoblogwriter.app/blog?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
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
    price: "19",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "19",
      priceCurrency: "USD",
      unitText: "MONTH",
    },
  },
  featureList: [
    "Automated blog content pipeline for React and Next.js",
    "Structured metadata and schema generation",
    "Programmatic content scheduling",
    "AI blog post generation with images and social copy",  
    "Headless blog layer for Next.js, Remix, and Astro",
    "Multi-workspace content pipelines",
    "Automated publishing with ISR revalidation and sitemap updates",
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
