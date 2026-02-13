import type { Metadata } from "next"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"

export const metadata: Metadata = {
    title: "Privacy Policy — Autoblogwriter",
    description: "Privacy Policy for Autoblogwriter. Learn how we collect, use, and protect your data.",
}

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
                        Last updated: February 2026
                    </p>

                    <div className="space-y-8 text-text-secondary leading-relaxed">
                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                1. Information We Collect
                            </h2>
                            <p className="mb-3">
                                We collect information you provide directly when you create an
                                account, subscribe to a plan, or contact us. This includes:
                            </p>
                            <ul className="list-disc list-inside space-y-1 ml-1">
                                <li>Name and email address</li>
                                <li>Payment information (processed securely by our payment provider)</li>
                                <li>Content preferences and configuration settings</li>
                                <li>Communications you send to us</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                2. How We Use Your Information
                            </h2>
                            <p className="mb-3">We use collected information to:</p>
                            <ul className="list-disc list-inside space-y-1 ml-1">
                                <li>Provide, maintain, and improve the Service</li>
                                <li>Process transactions and send related information</li>
                                <li>Send technical notices, updates, and support messages</li>
                                <li>Respond to your comments and questions</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                3. Data Storage and Security
                            </h2>
                            <p>
                                We use industry-standard security measures to protect your
                                data. Your information is stored on secure servers and
                                encrypted in transit. We do not sell your personal
                                information to third parties.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                4. Generated Content
                            </h2>
                            <p>
                                Blog content generated through the Service belongs to you.
                                We do not use your generated content to train AI models or
                                share it with other users. Generated content may be temporarily
                                stored on our servers for delivery purposes.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                5. Cookies and Analytics
                            </h2>
                            <p>
                                We use essential cookies to maintain your session and
                                preferences. We may use analytics tools to understand how the
                                Service is used. You can control cookie settings through your
                                browser.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                6. Third-Party Services
                            </h2>
                            <p>
                                We use third-party services for payment processing, hosting,
                                and analytics. These providers have their own privacy policies
                                and we encourage you to review them. We only share the minimum
                                information necessary for these services to function.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                7. Your Rights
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
                                8. Changes to This Policy
                            </h2>
                            <p>
                                We may update this policy from time to time. We will notify
                                you of material changes by email or through the Service.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-lg font-bold text-foreground mb-3">
                                9. Contact
                            </h2>
                            <p>
                                For privacy-related questions, contact us at{" "}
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
