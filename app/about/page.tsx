import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

import { getSignupUrl } from "@/lib/links";

const title = "About | Autoblogwriter";
const description =
  "Learn why Autoblogwriter exists, who it serves, and how it helps technical teams run content as a repeatable growth channel.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title,
    description,
    url: "/about",
    siteName: "Autoblogwriter",
    type: "article",
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            About
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-6">
            We built the content engine we wanted as developers.
          </h1>
          <p className="text-text-secondary text-lg mb-12 leading-relaxed">
            Engineering teams know content compounds. The problem is execution.
            Topic research, drafting, SEO metadata, scheduling, and publishing get
            pushed behind product work. Autoblogwriter exists to make content a
            reliable system instead of a side project.
          </p>

          <div className="space-y-10 text-text-secondary leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">
                The gap we saw
              </h2>
              <p>
                Most tools either force you into a generic CMS or stop at AI text
                generation. Teams still end up stitching together SEO, scheduling,
                and rendering by hand. We wanted one workflow that fits how
                Next.js teams actually ship.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">
                How Autoblogwriter works
              </h2>
              <p className="mb-4">
                Autoblogwriter handles topic ideation, draft generation, metadata,
                and publish scheduling in a managed content layer. Your app keeps
                control of presentation through React components and SDK helpers.
              </p>
              <p>
                The result is a headless blog workflow where Autoblogwriter is the
                CMS layer, without maintaining a separate custom backend stack.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold text-foreground mb-3">
                Who we serve
              </h2>
              <p>
                Our core users are dev founders, indie hackers, and lean growth
                teams that need consistent organic traffic but cannot justify a
                full-time content operation.
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row gap-4">
            <Button variant="accent" asChild>
              <Link href={getSignupUrl()}>
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
