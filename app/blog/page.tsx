import type { Metadata } from "next"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { fetchBlogPosts } from "@autoblogwriter/sdk/next"
import { BlogPostGrid } from "./BlogPostGrid"

export const metadata: Metadata = {
    title: "Blog — Autoblogwriter",
    description:
        "Insights on AI content generation, SEO strategy, and scaling organic traffic. From the Autoblogwriter team.",
}

export default async function BlogPage() {
    const { posts } = await fetchBlogPosts();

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

                    <BlogPostGrid posts={posts} />
                </div>
            </main>
            <Footer />
        </div>
    )
}
