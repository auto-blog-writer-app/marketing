import type { Metadata } from "next";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const title = "Privacy Policy | Autoblogwriter";
const description =
  "Read how Autoblogwriter collects, uses, and protects data across the marketing site and product.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title,
    description,
    url: "/privacy",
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

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
            Legal
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-2">
            Privacy Policy
          </h1>
          <p className="text-text-tertiary text-sm mb-12">
            Last updated: February 18, 2026
          </p>

          <div className="space-y-8 text-text-secondary leading-relaxed">
            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                1. Scope
              </h2>
              <p>
                This Privacy Policy explains how Autoblogwriter (&ldquo;Autoblogwriter&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and shares information
                when you visit our marketing site or use our product (the
                &ldquo;Service&rdquo;), including our web app, SDK, and API endpoints.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                2. Information We Collect
              </h2>
              <p className="mb-3">We collect information in a few ways:</p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">Account data:</span>{" "}
                  name, email address, authentication details, and workspace
                  settings (we use Better Auth for authentication).
                </li>
                <li>
                  <span className="font-medium text-foreground">Billing data:</span>{" "}
                  subscription status and payment metadata. Card details are
                  processed by Stripe; we do not store your full card number.
                </li>
                <li>
                  <span className="font-medium text-foreground">Content you submit:</span>{" "}
                  prompts, drafts, and configuration you provide to generate,
                  schedule, or publish content.
                </li>
                <li>
                  <span className="font-medium text-foreground">Support communications:</span>{" "}
                  messages you send to us (for example, support requests).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                3. Information Collected Automatically
              </h2>
              <p className="mb-3">
                When you use the Service, we automatically collect certain
                information, including:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Usage data (pages viewed, features used, clicks, and events)</li>
                <li>
                  Device and log data (IP address, browser type, and approximate
                  location derived from IP)
                </li>
                <li>Cookies and similar technologies (see Cookies &amp; Analytics below)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                4. How We Use Your Information
              </h2>
              <p className="mb-3">We use information to:</p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Provide and operate the Service (accounts, sessions, and billing)</li>
                <li>Generate and deliver AI-assisted content you request</li>
                <li>Maintain security, prevent fraud/abuse, and debug issues</li>
                <li>Understand usage and improve the Service and marketing site</li>
                <li>Communicate with you about support and important updates</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                5. AI Processing
              </h2>
              <p>
                The Service uses third-party AI model providers (such as OpenAI) to
                generate content. This means that prompts and related context you
                submit may be processed by those providers solely to produce
                outputs for you. We do not sell your personal information, and we
                do not share your generated content with other customers.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                6. Cookies and Analytics
              </h2>
              <p className="mb-3">
                We use cookies and similar technologies for:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">Essential functionality:</span>{" "}
                  sign-in, session management, and security.
                </li>
                <li>
                  <span className="font-medium text-foreground">Analytics:</span>{" "}
                  to understand usage and improve the Service (for example, Google
                  Analytics and PostHog).
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                7. Third-Party Services and Sharing
              </h2>
              <p>
                We use third-party services to run the Service, including payment
                processing (Stripe), analytics (Google Analytics and PostHog), and
                error monitoring/performance diagnostics (Sentry). We may share
                information with these vendors as needed to provide the Service.
                We only share what is necessary for them to perform services on our
                behalf, and they handle data under their own terms and policies.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                8. Data Retention
              </h2>
              <p>
                We retain personal information for as long as necessary to provide
                the Service, comply with legal obligations, resolve disputes, and
                enforce our agreements. We may retain certain records for billing,
                security, and audit purposes.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                9. Security
              </h2>
              <p>
                We use administrative, technical, and physical safeguards designed
                to protect your information. No method of transmission or storage
                is 100% secure, but we work to protect your data using
                industry-standard practices.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                10. Your Choices and Rights
              </h2>
              <p className="mb-3">You have the right to:</p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data</li>
                <li>Export your data in a portable format</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                11. Changes to This Policy
              </h2>
              <p>
                We may update this policy from time to time. We will notify you of
                material changes by email or through the Service.
              </p>
            </section>

            <section>
              <h2 className="font-display text-lg font-bold text-foreground mb-3">
                12. Contact
              </h2>
              <p>
                For privacy-related questions, contact us at{" "}
                <a href="mailto:support@autoblogwriter.app" className="text-primary hover:underline">
                  support@autoblogwriter.app
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
