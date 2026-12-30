import type { MetadataRoute } from "next"
import { generateBlogSitemap } from "@autoblogwriter/sdk/next"

export const revalidate = 300;

const BASE_URL = "https://autoblogwriter.app"

// Addresses only. Dates and frequencies are optional, and a value nobody has
// verified is worse than none.
const STATIC_PATHS = [
    "",
    "/pricing",
    "/use-cases",
    "/integrations",
    "/faq",
    "/about",
    "/contact",
    "/blog",
    "/overview",
    "/architecture",
    "/agentic-workflows",
    "/changelog",
    "/tools",
    "/tools/schema-validator",
    "/privacy",
    "/terms",
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const blogEntries = await generateBlogSitemap();

    return [...STATIC_PATHS.map((path) => ({ url: `${BASE_URL}${path}` })), ...blogEntries];
}
