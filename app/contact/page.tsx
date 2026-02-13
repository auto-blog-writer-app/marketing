import type { Metadata } from "next"
import { Navbar } from "@/components/Navbar"
import { ContactForm } from "@/components/ContactForm"
import { Footer } from "@/components/Footer"
import { MapPin, Mail, Phone } from "lucide-react"

export const metadata: Metadata = {
    title: "Contact — Autoblogwriter",
    description:
        "Questions about Autoblogwriter? Get in touch with our team. We usually respond within 24 hours.",
}

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <div className="space-y-8">
                            <div>
                                <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">Contact</p>
                                <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                                    Get in touch
                                </h1>
                                <p className="text-text-secondary text-lg max-w-[600px]">
                                    Have questions about our enterprise plans or need help with integration? Our team is here to help.
                                </p>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted shrink-0">
                                        <MapPin className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold text-sm mb-1">Headquarters</h3>
                                        <p className="text-text-secondary text-sm">
                                            123 Innovation Drive<br />
                                            San Francisco, CA 94103
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted shrink-0">
                                        <Mail className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold text-sm mb-1">Email</h3>
                                        <p className="text-text-secondary text-sm">support@autoblogwriter.app</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted shrink-0">
                                        <Phone className="h-5 w-5 text-primary" />
                                    </div>
                                    <div>
                                        <h3 className="font-display font-bold text-sm mb-1">Phone</h3>
                                        <p className="text-text-secondary text-sm">+1 (555) 123-4567</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
