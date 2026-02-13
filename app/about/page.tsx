import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "About — Autoblogwriter",
    description:
        "Autoblogwriter helps developers add AI-powered blogs to their Next.js apps. Learn about the team and mission behind the product.",
}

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
                        We believe every developer site deserves a blog.
                    </h1>
                    <p className="text-text-secondary text-lg mb-12 leading-relaxed">
                        Most developer teams know content drives growth. But building
                        and maintaining a blog is a time sink — picking topics, writing
                        drafts, handling SEO, keeping a schedule. Autoblogwriter exists so you
                        never have to choose between shipping product and shipping content.
                    </p>

                    <div className="space-y-10 text-text-secondary leading-relaxed">
                        <section>
                            <h2 className="font-display text-xl font-bold text-foreground mb-3">
                                The problem
                            </h2>
                            <p>
                                Content marketing works. Organic search is the highest-ROI
                                channel for most SaaS companies. But the traditional workflow —
                                brainstorm topics, research keywords, write 2,000-word posts,
                                optimize meta tags, schedule publishing — takes hours per post
                                and rarely survives contact with a real engineering sprint.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-xl font-bold text-foreground mb-3">
                                Our approach
                            </h2>
                            <p className="mb-4">
                                Autoblogwriter handles the entire pipeline. Our Idea Generator finds
                                high-impact topics based on your niche and audience. The AI
                                engine writes structured, SEO-optimized posts. The auto-scheduler
                                publishes them on a cadence you set. And our React SDK gives you
                                drop-in components so the blog lives inside your existing Next.js
                                app — not on a subdomain or third-party platform.
                            </p>
                            <p>
                                The result: a content engine that runs in the background while
                                your team focuses on building product.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-xl font-bold text-foreground mb-3">
                                Built for developers
                            </h2>
                            <p>
                                We are developers ourselves. Autoblogwriter is not a no-code page
                                builder or a WordPress plugin. It is a TypeScript SDK with
                                server-rendered React components, webhook integrations, and
                                a clean dashboard for reviewing content before it goes live.
                                Everything is designed to fit the way modern teams already work.
                            </p>
                        </section>

                        <section>
                            <h2 className="font-display text-xl font-bold text-foreground mb-3">
                                Where we are today
                            </h2>
                            <p>
                                Autoblogwriter is in public beta. Hundreds of developers are already
                                using it to generate and publish content for their Next.js apps.
                                We are actively shipping new features — better AI models, more
                                component options, deeper analytics — based on feedback from
                                the beta community.
                            </p>
                        </section>
                    </div>

                    <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row gap-4">
                        <Button variant="accent" asChild>
                            <Link href="/pricing">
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
    )
}
