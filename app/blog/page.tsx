import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { fetchBlogPosts } from "@autoblogwriter/sdk/next"
import { BlogPostList } from "@autoblogwriter/sdk/react"

import { PageShell } from "@/components/PageShell"
import { Section } from "@/components/Section"
import { blogPagePath, parsePageNumber, POSTS_PER_PAGE } from "@/lib/blog-pagination"
import { copy } from "@/lib/copy"
import { buildPageMetadata } from "@/lib/seo-metadata"

type BlogPageProps = { searchParams: Promise<{ page?: string | string[] }> }

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
    const { page } = await searchParams
    const { posts } = await fetchBlogPosts()

    return buildPageMetadata({
        title: "Blog | AutoBlogWriter",
        description: copy("meta.routes.blogDescription"),
        path: blogPagePath(parsePageNumber(page), posts.length),
    })
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
    const { page } = await searchParams
    const { posts } = await fetchBlogPosts()

    return (
        <PageShell>
            <Section className="blog-index">
                <p className="type-body prose-cap mb-5 text-text-secondary">{copy("blog.index.description")}</p>
                {/* The SDK renders the only H1 on this page from its title. */}
                <BlogPostList
                    title={copy("blog.index.h1")}
                    posts={posts}
                    linkComponent={Link}
                    layout="card"
                    postsPerPage={POSTS_PER_PAGE}
                    page={parsePageNumber(page)}
                    paginationHref={(nextPage) => `/blog?page=${nextPage}`}
                    imageComponent={Image}
                    imageProps={{ width: 1000, height: 1000 }}
                />
            </Section>
        </PageShell>
    )
}
