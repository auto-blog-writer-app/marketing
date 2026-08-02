import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoCloud } from "@/components/LogoCloud";
import { LandingProof } from "@/components/LandingProof";
import { HowItWorks } from "@/components/HowItWorks";
import { SDKShowcase } from "@/components/SDKShowcase";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { PricingTeaser } from "@/components/PricingTeaser";
import { homepageFaqs } from "@/lib/faq-data";
import { buildPageMetadata } from "@/lib/seo-metadata";
import {
  organizationSchema,
  softwareApplicationSchema,
  websiteSchema,
} from "@/lib/structured-data";

const title = "AutoBlogWriter — Automate Your Blog Pipeline for React & Next.js";

const description =
  "Automate your entire blog content pipeline for React and Next.js apps. Generate SEO-optimized posts, images, and social copy — then publish with validated metadata, schema, and internal links. Starting at $19/mo.";

export const metadata = buildPageMetadata({ title, description, path: "/" });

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
        <HowItWorks />
        <SDKShowcase />
        <FAQ items={homepageFaqs} />
        <PricingTeaser />
      </main>
      <Footer />
    </div>
  );
}
