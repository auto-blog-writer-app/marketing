import { Navbar } from "@/components/Navbar"
import { Hero } from "@/components/Hero"
import { SocialProof } from "@/components/SocialProof"
import { Features } from "@/components/Features"
import { HowItWorks } from "@/components/HowItWorks"
import { SDKShowcase } from "@/components/SDKShowcase"
import { Pricing } from "@/components/Pricing"
import { Testimonials } from "@/components/Testimonials"
import { FAQ } from "@/components/FAQ"
import { CTA } from "@/components/CTA"
import { Footer } from "@/components/Footer"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Autoblogwriter",
  url: "https://autoblogwriter.app",
  description:
    "AI-powered blog automation for Next.js. Generate SEO-optimized posts, schedule publishing, and display content with drop-in React components.",
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@autoblogwriter.app",
    contactType: "customer service",
  },
}

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Autoblogwriter",
  url: "https://autoblogwriter.app",
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does the AI generation work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You pick a topic (or let the Idea Generator suggest one). Our AI researches top-ranking content, then writes a unique, structured post with keyword optimization and meta tags built in.",
      },
    },
    {
      "@type": "Question",
      name: "Can I edit the posts before publishing?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Every post lands in your dashboard for review before it goes live. Edit, approve, or reschedule — you always have full control.",
      },
    },
    {
      "@type": "Question",
      name: "Does it work with my existing Next.js site?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Install the SDK, drop in the React components, and your blog is live. Works with any Next.js app using the App Router.",
      },
    },
    {
      "@type": "Question",
      name: "What happens if I cancel?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If you cancel, you keep all the content generated so far. Your subscription will remain active until the end of the current billing cycle.",
      },
    },
    {
      "@type": "Question",
      name: "Is there a free trial?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, every plan comes with a 14-day free trial. No credit card required.",
      },
    },
  ],
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([organizationSchema, websiteSchema, faqSchema]),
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
  )
}
