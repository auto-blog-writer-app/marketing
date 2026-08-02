import type { MetadataRoute } from "next"
import { generateBlogSitemap } from "@autoblogwriter/sdk/next"

export const revalidate = 300;

const BASE_URL = "https://autoblogwriter.app"

// Bump a route's date only when its content actually changes — a lastmod that
// moves on every deploy gets ignored by crawlers.
const STATIC_ROUTES: Array<{
    path: string
    lastModified: string
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
    priority: number
}> = [
    { path: "", lastModified: "2026-08-02", changeFrequency: "weekly", priority: 1 },
    { path: "/pricing", lastModified: "2026-08-02", changeFrequency: "monthly", priority: 0.9 },
    { path: "/blog", lastModified: "2026-08-02", changeFrequency: "weekly", priority: 0.8 },
    { path: "/agentic-workflows", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.8 },
    { path: "/overview", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.8 },
    { path: "/integrations", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.7 },
    { path: "/use-cases", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.7 },
    { path: "/architecture", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.6 },
    { path: "/faq", lastModified: "2026-08-02", changeFrequency: "monthly", priority: 0.6 },
    { path: "/changelog", lastModified: "2026-08-02", changeFrequency: "weekly", priority: 0.6 },
    { path: "/about", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", lastModified: "2026-07-01", changeFrequency: "monthly", priority: 0.5 },
    { path: "/terms", lastModified: "2026-07-01", changeFrequency: "yearly", priority: 0.3 },
    { path: "/privacy", lastModified: "2026-07-01", changeFrequency: "yearly", priority: 0.3 },
]

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
        ({ path, lastModified, changeFrequency, priority }) => ({
            url: `${BASE_URL}${path}`,
            lastModified,
            changeFrequency,
            priority,
        }),
    )

    const blogEntries = await generateBlogSitemap();

    return [...staticEntries, ...blogEntries];
}
