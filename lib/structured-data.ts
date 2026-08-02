const SITE_URL = "https://autoblogwriter.app";

const SITE_DESCRIPTION =
  "AutoBlogWriter is the API and SDK platform for agentic SEO execution. Generate posts, images, and social content, then publish through reliable workflows with indexing-ready metadata.";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AutoBlogWriter",
  url: SITE_URL,
  logo: `${SITE_URL}/og-image.png`,
  description: SITE_DESCRIPTION,
  sameAs: [
    "https://www.npmjs.com/package/@autoblogwriter/sdk",
    "https://github.com/auto-blog-writer-app",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "support@autoblogwriter.app",
    contactType: "customer support",
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AutoBlogWriter",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
};

export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AutoBlogWriter",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "19",
    highPrice: "149",
    priceCurrency: "USD",
    offerCount: 3,
    url: `${SITE_URL}/pricing`,
  },
  featureList: [
    "Agentic SEO workflow orchestration",
    "Structured metadata and schema generation",
    "Programmatic content scheduling",
    "Prompt-to-output blog post and image generation",
    "Managed content layer for modern app stacks",
    "Multi-workspace content pipelines",
    "Publishing automation with deployment hooks",
  ],
};

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path?: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: `${SITE_URL}${item.path}` } : {}),
    })),
  };
}
