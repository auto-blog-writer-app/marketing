import type { Metadata } from "next";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { SDKShowcase } from "@/components/SDKShowcase";
import { Pricing } from "@/components/Pricing";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

const title = "Autoblogwriter | Automated SEO Infrastructure for SaaS";

const description =
  "Automate structured SEO execution for your SaaS. Generate content, enforce metadata and schema, schedule publishing, and build compounding organic traffic without fragile manual workflows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Autoblogwriter",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Autoblogwriter",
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
  name: "Autoblogwriter",
  url: "https://autoblogwriter.app",
  description,
};

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Autoblogwriter",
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is this just an AI blog writer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Autoblogwriter is an SEO execution system. It enforces structured publishing, metadata, schema, and scheduling so organic traffic compounds consistently over time.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to build a custom blog backend?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Autoblogwriter provides a managed content layer for drafts, metadata, schema, and scheduling so you do not need to build or maintain a separate blog backend.",
      },
    },
    {
      "@type": "Question",
      name: "Can I edit posts before publishing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every draft is fully editable. You control copy, metadata, schema, and publishing schedules before anything goes live.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free trial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Paid plans include a 14-day trial with no credit card required so you can evaluate workflow fit and publishing reliability.",
      },
    },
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
            faqSchema,
          ]),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Features />
        <HowItWorks />
        <SDKShowcase />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
