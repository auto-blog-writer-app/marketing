import { fetchBlogPosts } from "@autoblogwriter/sdk/next"

import { copy } from "@/lib/copy"
import { DOCS_URL } from "@/lib/links"
import { helpLinks, primaryLinks, type SiteLink } from "@/lib/site-links"

export const revalidate = 3600

const BASE_URL = "https://autoblogwriter.app"

const technicalLinks: SiteLink[] = [
    { href: "/overview", label: copy("nav.drawer.developers") },
    { href: "/architecture", label: copy("dev.routes.architecture") },
    { href: "/agentic-workflows", label: copy("dev.routes.workflow") },
    { href: "/tools", label: copy("footer.links.tools") },
    { href: "/tools/schema-validator", label: copy("dev.routes.validator") },
    { href: "/changelog", label: copy("footer.links.changes") },
    { href: DOCS_URL, label: copy("footer.links.docs") },
    { href: `${DOCS_URL}llms-full.txt`, label: copy("meta.llms.docsFull") },
]

function listLinks(links: SiteLink[]): string {
    return links
        .map(({ href, label }) => `- [${label}](${href.startsWith("/") ? BASE_URL + href : href})`)
        .join("\n")
}

function buildStaticSections(): string {
    const businessLinks = [
        ...primaryLinks(),
        ...helpLinks().filter(({ href }) => href === "/about" || href === "/contact"),
    ]

    return [
        "# AutoBlogWriter",
        `> ${copy("meta.llms.summary")}`,
        copy("shared.action.trialNote"),
        copy("shared.action.currency"),
        `## ${copy("meta.llms.business")}`,
        listLinks(businessLinks),
        `## ${copy("meta.llms.technical")}`,
        listLinks(technicalLinks),
    ].join("\n\n") + "\n"
}

export async function GET() {
    let blogSection = ""
    try {
        const { posts } = await fetchBlogPosts()
        if (posts.length > 0) {
            const links = posts.map((post) => ({ href: `/blog/${post.slug}`, label: post.title }))
            blogSection = `\n## ${copy("footer.links.blog")}\n\n${listLinks(links)}\n`
        }
    } catch {
        // Blog API unavailable: serve the static sections without post links.
    }

    return new Response(buildStaticSections() + blogSection, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        },
    })
}
