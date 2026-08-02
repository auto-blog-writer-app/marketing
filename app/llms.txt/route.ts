import { fetchBlogPosts } from "@autoblogwriter/sdk/next"

export const revalidate = 3600

const BASE_URL = "https://autoblogwriter.app"

const STATIC_SECTIONS = `# AutoBlogWriter

> AutoBlogWriter is agentic SEO infrastructure: an API and SDK platform that generates and publishes SEO- and AI-search-optimized blog content. One agentic run researches, writes, and publishes a full blog post with an optional hero image and validated metadata (canonical URLs, Open Graph, BlogPosting JSON-LD schema), plus publish-time revalidation hooks that keep your sitemap and blog routes fresh. It crawls your site to extract brand voice and product context, runs keyword and competitor research, scores drafts against an SEO rubric with one-click fixes, and publishes on daily, weekly, or monthly schedules. Integrations: first-class Next.js support, drop-in React components, framework-agnostic helpers for Remix, Astro, and Express, a WordPress plugin, Shopify, and a REST API. The CLI returns machine-readable JSON envelopes and typed exit codes so AI agents can orchestrate it directly. Plans run $19–$149/month with a 3-day free trial, no credit card required.

## Key pages

- [Product overview](${BASE_URL}/overview): what the platform does and who it's for
- [Agentic workflows](${BASE_URL}/agentic-workflows): how automated content runs work end to end
- [Architecture](${BASE_URL}/architecture): how the platform is built
- [Integrations](${BASE_URL}/integrations): supported frameworks and platforms
- [Use cases](${BASE_URL}/use-cases): who uses AutoBlogWriter and how
- [Pricing](${BASE_URL}/pricing): plans from $19 to $149 per month
- [FAQ](${BASE_URL}/faq): common questions about content quality, SEO, and billing
- [Changelog](${BASE_URL}/changelog): release notes
- [Documentation](https://docs.autoblogwriter.app/): SDK, CLI, and API reference
- [LLM-ready docs](https://docs.autoblogwriter.app/llms-full.txt): full documentation for AI coding assistants
`

export async function GET() {
    let blogSection = ""
    try {
        const { posts } = await fetchBlogPosts()
        if (posts.length > 0) {
            const lines = posts.map(
                (post) => `- [${post.title}](${BASE_URL}/blog/${post.slug})`,
            )
            blogSection = `\n## Blog\n\n${lines.join("\n")}\n`
        }
    } catch {
        // Blog API unavailable — serve the static sections without post links.
    }

    return new Response(STATIC_SECTIONS + blogSection, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        },
    })
}
