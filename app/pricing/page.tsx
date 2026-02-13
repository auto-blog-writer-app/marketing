import type { Metadata } from "next"
import { Navbar } from "@/components/Navbar"
import { Pricing } from "@/components/Pricing"
import { FAQ } from "@/components/FAQ"
import { CTA } from "@/components/CTA"
import { Footer } from "@/components/Footer"

export const metadata: Metadata = {
    title: "Pricing — Autoblogwriter",
    description:
        "Start free with a 14-day trial. Plans for solo developers, growing teams, and agencies. AI blog generation, auto-scheduling, and SEO included.",
}

export default function PricingPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-20">
                <Pricing />
                <FAQ />
                <CTA />
            </main>
            <Footer />
        </div>
    )
}
