import { copy } from "./copy";
import { faqGroups } from "./faq-data";
import { OPERATOR_URL, SUPPORT_EMAIL } from "./links";
import { planList, plans, type MarketingPlan } from "./marketing-plans";

const SITE_URL = "https://autoblogwriter.app";

const summary = copy("meta.schema.summary");
const ORGANIZATION_ID = `${OPERATOR_URL}#organization`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: copy("operator.identity.name"),
  url: OPERATOR_URL,
  description: copy("operator.identity.byline", { operator: copy("operator.identity.name") }),
  contactPoint: {
    "@type": "ContactPoint",
    email: SUPPORT_EMAIL,
    contactType: copy("meta.schema.support"),
  },
};

const publisher = { "@id": ORGANIZATION_ID };

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AutoBlogWriter",
  url: SITE_URL,
  description: summary,
  publisher,
};

function monthlyOffer(plan: MarketingPlan) {
  const price = String(plan.monthlyCents / 100);
  return {
    "@type": "Offer",
    name: plan.name,
    price,
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "USD",
      unitCode: "MON",
    },
    url: `${SITE_URL}/pricing`,
  };
}

const application = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AutoBlogWriter",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: summary,
  publisher,
};

/** Home shows only the Starter price. */
export const homeApplicationSchema = {
  ...application,
  offers: monthlyOffer(plans.starter),
};

export const pricingSchema = {
  ...application,
  // The operator is named in full here because Organization itself is on the home page.
  publisher: { "@type": "Organization", ...publisher, name: organizationSchema.name, url: OPERATOR_URL },
  offers: planList.map(monthlyOffer),
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  ),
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
