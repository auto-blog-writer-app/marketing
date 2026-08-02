import type { MetadataRoute } from "next"

// AI crawlers are explicitly welcomed: being retrievable and citable by AI
// search/answer engines is a core outcome this product sells.
const AI_CRAWLERS = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "anthropic-ai",
    "Claude-Web",
    "PerplexityBot",
    "Google-Extended",
    "CCBot",
    "Applebot-Extended",
    "meta-externalagent",
]

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
            },
            ...AI_CRAWLERS.map((userAgent) => ({
                userAgent,
                allow: "/",
            })),
        ],
        host: "https://autoblogwriter.app",
        sitemap: "https://autoblogwriter.app/sitemap.xml",
    }
}
