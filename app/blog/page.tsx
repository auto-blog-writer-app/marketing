import Link from "next/link"
import Image from "next/image"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { fetchBlogPosts } from "@autoblogwriter/sdk/next"
import { BlogPostList } from "@autoblogwriter/sdk/react"
import { buildPageMetadata } from "@/lib/seo-metadata"

export const metadata = buildPageMetadata({
    title: "Blog | AutoBlogWriter",
    description:
        "Insights on developer-led content infrastructure, API publishing, and practical SEO automation from the AutoBlogWriter team.",
    path: "/blog",
})

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
    const { page } = await searchParams;
    const { posts } = await fetchBlogPosts();
    const pageNumber = Math.max(1, Number(page ?? "1"));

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
                            Insights, strategies, and updates from the AutoBlogWriter team.
                        </p>
                    </div>
                    <BlogPostList posts={posts} linkComponent={Link} layout="card" postsPerPage={6} page={pageNumber} paginationHref={(nextPage) => `/blog?page=${nextPage}`} 
                        imageComponent={Image} imageProps={{ width: 1000, height: 1000 }}/>
                </div>
            </main>
            <Footer />
        </div>
    )
}
