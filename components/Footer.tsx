"use client"

import Link from "next/link"
import { Github, Twitter } from "lucide-react"

import { trackMarketingEvent } from "@/lib/marketingAnalytics"

export function Footer() {
    return (
        <footer className="border-t border-border bg-surface-1">
            <div className="container mx-auto px-4 py-16 md:px-6 md:py-20">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-1.5 mb-4" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_logo" })}>
                            <span className="font-display text-xl font-bold text-foreground tracking-tight">
                                autoblogwriter
                            </span>
                            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        </Link>
                        <p className="text-sm text-text-secondary max-w-xs mb-8 leading-relaxed">
                            AI-powered blog automation for React and SSR apps.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Product</h3>
                        <Link href="/#features" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_product_features" })}>Features</Link>
                        <Link href="/pricing" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_product_pricing" })}>Pricing</Link>
                        <Link href="https://docs.autoblogwriter.app/" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_product_docs" })}>Documentation</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Resources</h3>
                        <Link href="/blog" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_resources_blog" })}>Blog</Link>
                        <Link href="/#how-it-works" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_resources_how_it_works" })}>How It Works</Link>
                        <Link href="/faq" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_resources_faq" })}>FAQ</Link>
                        <Link href="/tools/schema-validator" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_resources_faq" })}>Schema Validator</Link>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h3 className="font-display font-bold text-sm mb-1">Company</h3>
                        <Link href="/about" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_company_about" })}>About</Link>
                        <Link href="/contact" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_company_contact" })}>Contact</Link>
                        <Link href="/terms" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_company_terms" })}>Terms</Link>
                        <Link href="/privacy" className="text-sm text-text-secondary hover:text-foreground transition-colors" onClick={() => trackMarketingEvent("marketing_nav_clicked", { section: "footer", position: "footer_company_privacy" })}>Privacy</Link>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-border text-sm text-text-tertiary">
                    <p>&copy; {new Date().getFullYear()} Autoblogwriter. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
