import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Privacy Policy | AutoBlogWriter";
const description =
  "Read what AutoBlogWriter collects on this website and in the product, which providers receive it, and the choices you have.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/privacy",
  type: "article",
});

export default function PrivacyPage() {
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
            Privacy Policy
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
                1. Scope
              </h2>
              <p>
                This Privacy Policy explains how AutoBlogWriter (&ldquo;AutoBlogWriter&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects, uses, and shares information
                when you visit our marketing site or use our product (the
                &ldquo;Service&rdquo;), including our web app, SDK, and API endpoints.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                2. Information We Collect
              </h2>
              <p className="mb-3">
                We collect information in a few ways:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">Account data:</span>{" "}
                  name, email address, authentication details,
                  and workspace settings (we use Better Auth
                  for authentication). If you choose to sign
                  in with Google, Google confirms who you are.
                </li>
                <li>
                  <span className="font-medium text-foreground">Billing data:</span>{" "}
                  subscription status and payment metadata.
                  Card details are processed by Stripe; we do
                  not store your full card number.
                </li>
                <li>
                  <span className="font-medium text-foreground">Content you submit:</span>{" "}
                  business details, prompts, drafts, and
                  configuration you provide to generate,
                  schedule, or publish content. If you give us
                  your website address, we read its pages to
                  collect your business details.
                </li>
                <li>
                  <span className="font-medium text-foreground">Website connections:</span>{" "}
                  the details you enter to connect a service,
                  described in section 6.
                </li>
                <li>
                  <span className="font-medium text-foreground">Support communications:</span>{" "}
                  messages you send to us. The contact form on
                  this site is sent through Formspree with
                  your name, email address, and message. A
                  help message from the product also includes
                  your account name and email address, your
                  business, the page you were on, and your
                  browser and IP address. It can include your
                  website address and how you asked us to
                  reach you.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                3. Information Collected Automatically
              </h2>
              <p className="mb-3">
                When you use the Service, we automatically collect certain
                information. On this marketing site, analytics and advertising
                tags load only if you accept them. The information includes:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>Usage data (pages viewed, features used, clicks, and events)</li>
                <li>
                  Device and log data (IP address, browser type, and approximate
                  location derived from IP)
                </li>
                <li>Cookies and similar technologies (see Cookies and Analytics below)</li>
              </ul>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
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
              <h2 className="type-h3 mb-3 text-foreground">
                5. AI Processing
              </h2>
              <p>
                The Service uses third-party AI model providers to
                generate content. OpenAI receives your business
                details, text read from your website, your
                prompts, and draft text to suggest topics and to
                write, edit, and score posts. fal.ai receives a
                written description of each picture to make, which
                can draw on your post and brand details. This
                means that prompts and related context you submit
                may be processed by those providers solely to
                produce outputs for you. We do not sell your
                personal information, and we do not share your
                generated content with other customers.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                6. Website Connections and Private Links
              </h2>
              <p className="mb-3">
                If you connect a service or share a post, we store
                what is needed to do it:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">WordPress:</span>{" "}
                  your site address, username, and application
                  password. The password is stored encrypted.
                </li>
                <li>
                  <span className="font-medium text-foreground">Shopify:</span>{" "}
                  your store address, the blog you choose, and
                  the client ID and client secret of the app
                  made in your own Shopify account. The secret
                  is stored encrypted.
                </li>
                <li>
                  <span className="font-medium text-foreground">Google Analytics:</span>{" "}
                  the access Google grants us to read your reports and, if Google provides it, the email
                  address of the account you connected. We ask for read-only access.
                </li>
                <li>
                  <span className="font-medium text-foreground">Helper links:</span>{" "}
                  you can make a private link to one finished
                  post for the person who looks after your
                  website. Anyone with the link can see the
                  post, your business name, your name, and
                  your website address. It stops working after
                  30 days, or sooner if you turn it off. If
                  your helper gives a name or the address of
                  the post, we store it.
                </li>
                <li>
                  <span className="font-medium text-foreground">Approval links:</span>{" "}
                  our emails about upcoming posts contain a private link. Anyone with the link
                  can read that post and approve or stop it,
                  so do not forward the email.
                </li>
              </ul>
              <p className="mt-3">
                Disconnecting WordPress, Shopify, or Google
                Analytics in the product deletes the connection
                details we stored for it. The private link pages
                do not load analytics, advertising, or
                error-reporting tools.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                7. Cookies and Analytics
              </h2>
              <p className="mb-3">
                We use cookies and similar technologies for:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">Essential functionality:</span>{" "}
                  sign-in, session management, security, and
                  remembering your settings in the product.
                </li>
                <li>
                  <span className="font-medium text-foreground">Analytics on this site:</span>{" "}
                  Google Analytics and PostHog, to understand
                  usage and improve the site. They load only
                  after you accept optional cookies.
                </li>
                <li>
                  <span className="font-medium text-foreground">Advertising on this site:</span>{" "}
                  Google Ads, to measure our advertising. It
                  loads only after you accept optional
                  cookies.
                </li>
                <li>
                  <span className="font-medium text-foreground">Analytics in the product:</span>{" "}
                  PostHog records pages viewed and features
                  used, linked to your account, name, and
                  email address. The product also loads
                  Google&rsquo;s analytics and advertising
                  tag, with storage for both turned off unless
                  consent has been recorded.
                </li>
              </ul>
              <p className="mt-3">
                Your cookie choice on this site is stored in your
                browser&rsquo;s local storage as
                &ldquo;accepted&rdquo; or &ldquo;declined&rdquo;.
                We set no end date for it, so it stays until you
                change it or clear your browser data. If your
                browser blocks storage, the choice lasts only
                until you leave or reload the site. You can change
                it at any time with &ldquo;Cookie settings&rdquo;
                at the bottom of any page.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                8. Third-Party Services and Sharing
              </h2>
              <p className="mb-3">
                We use third-party services to run the Service:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-1">
                <li>
                  <span className="font-medium text-foreground">AI:</span>{" "}
                  OpenAI (text) and fal.ai (pictures).
                </li>
                <li>
                  <span className="font-medium text-foreground">Payments:</span>{" "}
                  Stripe.
                </li>
                <li>
                  <span className="font-medium text-foreground">Email:</span>{" "}
                  Postmark, which sends our account, approval,
                  and post emails.
                </li>
                <li>
                  <span className="font-medium text-foreground">Analytics and advertising:</span>{" "}
                  Google Analytics, Google Ads, and PostHog.
                </li>
                <li>
                  <span className="font-medium text-foreground">Error monitoring and performance diagnostics:</span>{" "}
                  Sentry, in the product. It also records some
                  sessions on screen to help us find faults.
                </li>
                <li>
                  <span className="font-medium text-foreground">Messages:</span>{" "}
                  Formspree for the contact form on this site,
                  and Slack, where our team receives help
                  messages and notices of new accounts.
                </li>
                <li>
                  <span className="font-medium text-foreground">Hosting and storage:</span>{" "}
                  Vercel for this site, Render for the
                  product, and Amazon Web Services for
                  pictures.
                </li>
                <li>
                  <span className="font-medium text-foreground">Search data:</span>{" "}
                  treg.to, for live search figures. This
                  lookup is off by default. If we turn it on
                  for Growth and Scale plans, it receives
                  keywords, questions, your location, the type
                  of business you run, and a reference number
                  for your business.
                </li>
              </ul>
              <p className="mt-3">
                We also send your posts to the websites you
                connect. We may share information with these
                vendors as needed to provide the Service. We only
                share what is necessary for them to perform
                services on our behalf, and they handle data under
                their own terms and policies.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                9. Data Retention
              </h2>
              <p>
                We retain personal information for as long as necessary to provide
                the Service, comply with legal obligations, resolve disputes, and
                enforce our agreements. We may retain certain records for billing,
                security, and audit purposes.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                10. Security
              </h2>
              <p>
                We use administrative, technical, and physical safeguards designed
                to protect your information. No method of transmission or storage
                is 100% secure, but we work to protect your data using
                industry-standard practices.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                11. Your Choices and Rights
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
              <h2 className="type-h3 mb-3 text-foreground">
                12. Changes to This Policy
              </h2>
              <p>
                We may update this policy from time to time. We will notify you of
                material changes by email or through the Service.
              </p>
            </section>

            <section>
              <h2 className="type-h3 mb-3 text-foreground">
                13. Contact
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
