import { buildPageMetadata } from "@/lib/seo-metadata";
import { SchemaValidatorClient } from "./SchemaValidatorClient";

const title = "Free JSON-LD Schema Validator for Next.js | AutoBlogWriter";
const description =
  "Validate your JSON-LD structured data instantly. Check for missing required fields, rich result eligibility, and common schema.org mistakes — free, no account needed.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/tools/schema-validator",
  type: "website",
});

export default function SchemaValidatorPage() {
  return <SchemaValidatorClient />;
}