import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { getFaqs } from "@/lib/faq-data";
import { DOCS_URL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { SchemaValidatorClient } from "./SchemaValidatorClient";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.validatorTitle"),
  description: copy("meta.routes.validatorDescription"),
  path: "/tools/schema-validator",
});

const [faqSample] = getFaqs(["writing.ai"]);

export default function SchemaValidatorPage() {
  return (
    <PageShell>
      <PageHero
        title="JSON-LD Schema Validator"
        lead={copy("validator.tool.lead")}
      />
      <Section className="pt-10 lg:pt-16">
        <div className="panel p-5 lg:p-9">
          <SchemaValidatorClient
            faqSample={{ question: faqSample.question, answer: faqSample.answer }}
            copyLabel={copy("validator.tool.copy")}
            clearLabel={copy("validator.tool.clear")}
          />
        </div>
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="type-body prose-cap text-text-secondary">{copy("validator.tool.note")}</p>
          <TrackedLink
            href={DOCS_URL}
            section="schema_validator"
            event="marketing_docs_clicked"
            className="btn-outline self-start"
          >
            {copy("footer.links.docs")}
          </TrackedLink>
        </div>
      </Section>
    </PageShell>
  );
}
