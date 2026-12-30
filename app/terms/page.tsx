import Link from "next/link";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Terms of Service | AutoBlogWriter";
const description =
  "Review the AutoBlogWriter terms for account use, billing, ownership, and platform service limitations.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/terms",
  type: "article",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-20 lg:pb-32">
        <div className="page-hero">
          <div className="wrap max-w-4xl md:max-w-4xl">
          <p className="type-label mb-4">
            Legal
          </p>
          <h1 className="type-h1">
            Terms of Service
          </h1>
          <p className="mt-5 text-text-secondary">
            Last updated: December 30, 2026
          </p>
          <p className="mt-1 text-text-secondary">{copy("operator.identity.legal")}</p>

          </div>
        </div>
        <div className="wrap mt-12 max-w-4xl md:max-w-4xl lg:mt-16">
          <div className="space-y-10 border-t border-border pt-10 leading-relaxed text-text-secondary">
            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or using AutoBlogWriter (&ldquo;the Service&rdquo;),
                you agree to be bound by these Terms of Service. If you do not
                agree to these terms, do not use the Service.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                2. Description of Service
              </h2>
              <p className="mb-3">
                AutoBlogWriter provides AI-powered blog content
                generation, scheduling, and publishing tools
                delivered through a web dashboard, with an API,
                React SDK, and command-line tool (CLI) for
                developers. The Service is provided on a
                subscription basis. New accounts get one 3-day
                trial of the Starter plan, with no credit card.
              </p>
              <p>
                The Service publishes to WordPress and Shopify
                once you connect your site. Where we cannot
                publish for you, you can copy a finished post into
                your website yourself, or send a private link to
                someone who does it for you. We also email you
                about upcoming posts that need your decision, with
                a private link to approve or stop each one. Anyone
                who has a private link can use it, so share it
                with care.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                3. Accounts and Security
              </h2>
              <p>
                You are responsible for maintaining the security of your account
                and password. You are responsible for all activity that occurs
                under your account.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                4. Your Content and Ownership
              </h2>
              <p>
                You retain ownership of all content generated through the Service.
                AutoBlogWriter does not claim any intellectual property rights over
                content created by or for you.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                5. Acceptable Use and Abuse Prevention
              </h2>
              <p className="mb-3">
                You agree not to misuse the Service. Prohibited uses include:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Illegal, harmful, threatening, abusive, or defamatory content</li>
                <li>Infringing content or content that violates third-party rights</li>
                <li>Spam, deceptive behavior, or attempts to evade enforcement</li>
                <li>
                  Reverse engineering, scraping, probing, or disrupting the Service
                </li>
                <li>
                  Excessive, automated, or abusive usage of AI features (including
                  attempts to bypass usage limits)
                </li>
              </ul>
              <p className="mt-3">
                To protect the Service and other customers, we may apply rate
                limits or throttling to AI features, restrict certain actions, or
                suspend/terminate accounts when we detect abuse, unusual activity,
                or repeated violations of these Terms.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                6. Payment and Billing (Stripe)
              </h2>
              <p className="mb-3">
                Paid plans are billed in advance and processed by
                Stripe. By subscribing, you authorize us (through
                Stripe) to charge your payment method on a
                recurring basis according to your plan. You can
                cancel at any time; unless required by law, we do
                not provide refunds for partial billing periods.
              </p>
              <p>
                When a trial ends or a plan stops, you can still
                read and copy your posts, but you cannot write new
                ones. Scheduled posts that come due are held. They
                do not go out until you choose a plan and set a
                new date.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                7. AI Outputs and Your Responsibility
              </h2>
              <p className="mb-3">
                The Service uses AI to generate text, metadata,
                and pictures based on inputs you provide. AI
                outputs may be inaccurate, incomplete, or
                inappropriate for your use case. You are
                responsible for reviewing, editing, and verifying
                outputs (including citations, claims, and
                compliance with applicable laws and platform
                policies) before you publish or rely on them.
              </p>
              <p>
                You choose how posts from automatic posting, and
                posts you schedule in a group, go out. With
                &ldquo;Ask me first&rdquo;, the default, a post
                waits until you approve it. With &ldquo;Tell me
                first&rdquo;, it goes out unless you stop it. With
                &ldquo;Publish automatically&rdquo;, it goes out
                on its date. A post you open, read, and schedule
                yourself counts as approved. You are responsible
                for what is published under any of these choices.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                8. Third-Party Services
              </h2>
              <p>
                The Service may integrate with or rely on
                third-party services. The main ones are listed in
                section 8 of our{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
                . Your use of those
                services may be subject to their terms and
                policies.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                9. Disclaimer of Warranties
              </h2>
              <p>
                The Service is provided &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo; without warranties of any kind, whether express,
                implied, or statutory, including implied warranties of
                merchantability, fitness for a particular purpose, and
                non-infringement.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                10. Limitation of Liability
              </h2>
              <p>
                To the fullest extent permitted by law, AutoBlogWriter will not be
                liable for any indirect, incidental, special, consequential, or
                punitive damages, or any loss of profits, revenues, data, or
                goodwill, arising from or related to your use of the Service.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                11. Termination
              </h2>
              <p>
                You may stop using the Service at any time. We may suspend or
                terminate your access to the Service if you violate these Terms,
                if required by law, or to protect the Service and other customers.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                12. Changes to Terms
              </h2>
              <p>
                We reserve the right to modify these terms at any time. Continued
                use of the Service after changes constitutes acceptance of the
                updated terms. We will notify
                you of material changes by email or through the Service.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                13. Contact
              </h2>
              <p>
                Questions about these terms? Reach out at{" "}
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
