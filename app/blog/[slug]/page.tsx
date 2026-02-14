import Link from "next/link"
import Image from "next/image"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { fetchBlogPost, generatePostMetadata } from "@autoblogwriter/sdk/next"
import { BlogPost } from "@autoblogwriter/sdk/react"

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    return generatePostMetadata(slug);
}

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
    })
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await fetchBlogPost(slug);
    const dateStr = post.publishedAt ?? post.updatedAt;
    const readTime = post.metadata?.readingTimeMinutes;

    return (
        <div className="min-h-screen bg-background">
            <Navbar />
            <main className="pt-24 pb-16">
                {/* Header */}
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-1.5 text-sm text-text-tertiary hover:text-foreground transition-colors mb-8"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to blog
                        </Link>

                        {post.categories && post.categories.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {post.categories.map((category) => (
                                    <span
                                        key={category}
                                        className="text-xs font-medium px-2.5 py-1 bg-accent-muted rounded-full text-primary"
                                    >
                                        {category}
                                    </span>
                                ))}
                            </div>
                        )}

                        <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-foreground mb-4">
                            {post.title}
                        </h1>

                        <div className="flex items-center gap-3 text-sm text-text-tertiary mb-10">
                            <time dateTime={dateStr}>{formatDate(dateStr)}</time>
                            {readTime && (
                                <>
                                    <span className="text-border-hover">·</span>
                                    <span>{readTime} min read</span>
                                </>
                            )}
                        </div>

                        {post.images?.hero?.url && (
                            <Image
                                src={post.images?.hero?.url}
                                alt={post.title}
                                className="w-full aspect-video object-cover rounded-2xl border border-border mb-12"
                            />
                        )}
                    </div>
                </div>

                {/* Article body */}
                <div className="container mx-auto px-4 md:px-6">
                    <div className="max-w-3xl mx-auto blog-post-content">
                        <BlogPost
                            post={post}
                            showTitle={false}
                            showDate={false}
                            className=""
                        />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
