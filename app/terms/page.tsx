import type { Metadata } from "next"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

export const metadata: Metadata = {
    title: "Terms of Service — Autoblogwriter",
    description: "Terms of Service for Autoblogwriter. Read our terms and conditions for using the platform.",
}

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                    <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                        Legal
                    </p>
                    <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-2">
                        Terms of Service
                    </h1>
                    <p className="text-text-tertiary text-sm mb-12">
                        Last updated: February 2026
                    </p>

                    <div className="prose-custom space-y-8 text-text-secondary leading-relaxed">
                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                1. Acceptance of Terms
                            </h2>
                            <p>
                                By accessing or using Autoblogwriter (&ldquo;the Service&rdquo;), you
                                agree to be bound by these Terms of Service. If you do not agree
                                to these terms, do not use the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                2. Description of Service
                            </h2>
                            <p>
                                Autoblogwriter provides AI-powered blog content generation,
                                scheduling, and publishing tools delivered through a web
                                dashboard and React SDK. The Service is provided on a
                                subscription basis.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                3. Accounts
                            </h2>
                            <p>
                                You are responsible for maintaining the security of your account
                                and password. You are responsible for all activity that occurs
                                under your account.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                4. Content Ownership
                            </h2>
                            <p>
                                You retain ownership of all content generated through the
                                Service. Autoblogwriter does not claim any intellectual property
                                rights over content created by or for you.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                5. Acceptable Use
                            </h2>
                            <p>
                                You agree not to use the Service to generate content that is
                                illegal, harmful, threatening, abusive, defamatory, or otherwise
                                objectionable. We reserve the right to suspend accounts that
                                violate this policy.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                6. Payment and Billing
                            </h2>
                            <p>
                                Paid plans are billed in advance on a monthly basis.
                                Refunds are not provided for partial months of service.
                                You may cancel your subscription at any time and will retain
                                access through the end of your current billing period.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                7. Limitation of Liability
                            </h2>
                            <p>
                                The Service is provided &ldquo;as is&rdquo; without warranties
                                of any kind. Autoblogwriter shall not be liable for any indirect,
                                incidental, special, or consequential damages arising from
                                your use of the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                8. Changes to Terms
                            </h2>
                            <p>
                                We reserve the right to modify these terms at any time.
                                Continued use of the Service after changes constitutes
                                acceptance of the updated terms. We will notify users of
                                material changes via email.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                9. Contact
                            </h2>
                            <p>
                                Questions about these terms? Reach out at{" "}
                                <a href="mailto:support@autoblogwriter.app" className="text-primary hover:underline">
                                    support@autoblogwriter.app
                                </a>.
                            </p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
