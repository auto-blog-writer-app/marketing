import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { Navbar } from "@/components/Navbar"
import { Footer } from "@/components/Footer"
import { fetchBlogPost, generatePostMetadata } from "@autoblogwriter/sdk/next"
import { BlogPost } from "@autoblogwriter/sdk/react"
import { normalizeGeneratedMetadata } from "@/lib/seo-metadata"

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    const metadata = await generatePostMetadata(slug);
    return normalizeGeneratedMetadata(metadata);
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await fetchBlogPost(slug).catch((error) => {
        notFound();
    });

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
                        <BlogPost post={post} className="" showHeroImage={true}  imageComponent={Image} imageProps={{ width: 1000, height: 1000 }} />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    )
}
