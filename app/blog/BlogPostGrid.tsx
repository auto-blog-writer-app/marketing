"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import type { BlogPost } from "@autoblogwriter/sdk"
import { Button } from "@/components/ui/button"

const PAGE_SIZE = 6;

function formatDate(dateStr: string) {
    return new Date(dateStr).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    })
}

export function BlogPostGrid({ posts }: { posts: BlogPost[] }) {
    const [visible, setVisible] = useState(PAGE_SIZE);
    const visiblePosts = posts.slice(0, visible);
    const hasMore = visible < posts.length;

    return (
        <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visiblePosts.map((post) => {
                    const dateStr = post.publishedAt ?? post.updatedAt;
                    const readTime = post.metadata?.readingTimeMinutes;
                    const category = post.categories?.[0];

                    return (
                        <article
                            key={post.slug}
                            className="group flex flex-col h-full rounded-2xl border border-border bg-surface-2 overflow-hidden transition-all duration-200 hover:border-border-hover hover:-translate-y-1"
                        >
                            {post.metadata?.ogImageUrl ? (
                                <Image
                                    width={1000}
                                    height={1000}
                                    src={post.metadata.ogImageUrl}
                                    alt={post.title}
                                    className="aspect-video w-full object-cover"
                                />
                            ) : (
                                <div className="aspect-video w-full bg-surface-3 flex items-center justify-center text-text-tertiary text-sm">
                                    Image Placeholder
                                </div>
                            )}
                            <div className="p-6 flex flex-col flex-1">
                                <div className="flex justify-between items-center mb-3">
                                    {category && (
                                        <span className="text-xs font-medium px-2.5 py-1 bg-accent-muted rounded-full text-primary">
                                            {category}
                                        </span>
                                    )}
                                    {readTime && (
                                        <span className="text-xs text-text-tertiary">{readTime} min read</span>
                                    )}
                                </div>
                                <h2 className="font-display font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                </h2>
                                <p className="text-sm text-text-secondary line-clamp-3 mb-4 flex-1">
                                    {post.excerpt ?? post.content.slice(0, 180)}
                                </p>
                                <div className="text-xs text-text-tertiary">
                                    {formatDate(dateStr)}
                                </div>
                            </div>
                        </article>
                    )
                })}
            </div>

            {hasMore && (
                <div className="mt-12 flex justify-center">
                    <Button variant="outline" size="lg" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                        Load More
                    </Button>
                </div>
            )}
        </>
    )
}
