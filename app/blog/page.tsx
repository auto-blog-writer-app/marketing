import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
    title: "Blog — Autoblogwriter",
    description:
        "Insights on AI content generation, SEO strategy, and scaling organic traffic. From the Autoblogwriter team.",
}

const blogPosts = [
    {
        title: "How AI is changing content marketing in 2024",
        excerpt: "Discover the latest trends in AI-generated content and how to stay ahead of the curve.",
        date: "Dec 12, 2023",
        readTime: "5 min read",
        slug: "ai-content-marketing-2024",
        category: "AI Trends"
    },
    {
        title: "5 scalable SEO strategies for SaaS startups",
        excerpt: "Learn how to build a content engine that drives organic traffic without breaking the bank.",
        date: "Dec 10, 2023",
        readTime: "8 min read",
        slug: "scalable-seo-strategies",
        category: "SEO"
    },
    {
        title: "Why you need to automate your blog scheduling",
        excerpt: "Consistency is key. See how automated scheduling can improve your engagement metrics.",
        date: "Dec 5, 2023",
        readTime: "4 min read",
        slug: "automate-blog-scheduling",
        category: "Automation"
    },
    {
        title: "Case Study: 0 to 10k visitors in 3 months",
        excerpt: "A deep dive into how one startup used AutoBlogWriter to scale their traffic rapidly.",
        date: "Nov 28, 2023",
        readTime: "10 min read",
        slug: "case-study-0-to-10k",
        category: "Case Studies"
    },
    {
        title: "The ultimate guide to keyword clustering",
        excerpt: "Master the art of grouping keywords to dominate search engine results pages.",
        date: "Nov 22, 2023",
        readTime: "12 min read",
        slug: "keyword-clustering-guide",
        category: "SEO"
    },
    {
        title: "Integrating Next.js with headless CMS",
        excerpt: "A technical walkthrough of setting up your content pipeline for maximum performance.",
        date: "Nov 15, 2023",
        readTime: "15 min read",
        slug: "nextjs-headless-cms",
        category: "Engineering"
    }
]

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col items-center text-center space-y-4 mb-16">
                        <p className="text-sm font-medium text-primary tracking-wide uppercase">Blog</p>
                        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            Latest from the blog
                        </h1>
                        <p className="max-w-[700px] text-text-secondary md:text-xl">
                            Insights, strategies, and updates from the Autoblogwriter team.
                        </p>
                    </div>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {blogPosts.map((post) => (
                            <article
                                key={post.slug}
                                className="group flex flex-col h-full rounded-2xl border border-border bg-surface-2 overflow-hidden transition-all duration-200 hover:border-border-hover hover:-translate-y-1"
                            >
                                <div className="aspect-video w-full bg-surface-3 flex items-center justify-center text-text-tertiary text-sm">
                                    Image Placeholder
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex justify-between items-center mb-3">
                                        <span className="text-xs font-medium px-2.5 py-1 bg-accent-muted rounded-full text-primary">
                                            {post.category}
                                        </span>
                                        <span className="text-xs text-text-tertiary">{post.readTime}</span>
                                    </div>
                                    <h2 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                    </h2>
                                    <p className="text-sm text-text-secondary line-clamp-3 mb-4 flex-1">
                                        {post.excerpt}
                                    </p>
                                    <div className="text-xs text-text-tertiary">
                                        {post.date}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-center">
                        <Button variant="outline" size="lg">
                            Load More
                        </Button>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
