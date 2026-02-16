import type { Metadata } from "next";

import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SocialProof } from "@/components/SocialProof";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { SDKShowcase } from "@/components/SDKShowcase";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

const title = "Autoblogwriter — Your Next.js blog, on autopilot.";
const description =
  "Ship an SEO-ready blog in your Next.js app with AI-generated posts, automatic metadata, scheduling, and React components.";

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
    contactType: "customer service",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Autoblogwriter",
  url: "https://autoblogwriter.app",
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
    "AI blog post generation",
    "Automatic SEO metadata generation",
    "Programmatic SEO content scheduling",
    "React blog components for Next.js",
    "Google Analytics integration",
    "Multi-workspace collaboration",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does Autoblogwriter work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Connect your workspace and brand context, generate SEO-focused posts with AI, then publish on schedule and render everything in your Next.js app with React components.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need to build a custom blog backend?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Autoblogwriter provides the managed CMS layer for drafts, metadata, and scheduling, so you do not need to build a separate custom blog backend.",
      },
    },
    {
      "@type": "Question",
      name: "Can I edit posts before publishing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every draft is editable before publish. You can review, update SEO fields, and schedule each post when you are ready.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free trial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Paid plans include a 14-day free trial with no credit card required.",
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
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
