import { CloseBand } from "@/components/CTA";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { Heading, Section } from "@/components/Section";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { faqGroups } from "@/lib/faq-data";
import { buildPageMetadata } from "@/lib/seo-metadata";
import { faqSchema } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.faqTitle"),
  description: copy("meta.routes.faqDescription"),
  path: "/faq",
});

const closeLinks = [
  { href: "/contact", label: copy("footer.links.contact") },
  { href: "/pricing", label: copy("nav.bar.pricing") },
  { href: "/terms", label: copy("footer.links.terms") },
];

export default function FAQPage() {
  return (
    <PageShell>
      <JsonLd data={faqSchema} />
      <PageHero
        title={copy("faq.intro.h1")}
      >
        <nav aria-label={copy("faq.intro.jump")} className="mt-8">
          <ul className="flex flex-wrap gap-3">
            {faqGroups.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`} className="btn-outline">
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      {faqGroups.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
          className={index ? undefined : "lg:pt-24"}
          wrapClassName="grid gap-8 lg:grid-cols-[4fr_8fr] lg:gap-16"
        >
          <Heading level={2} className="lg:sticky lg:top-28 lg:self-start lg:text-[2.5rem]">
            {group.title}
          </Heading>
          <FAQ items={group.items} section={`faq_${group.id}`} />
        </Section>
      ))}

      <CloseBand title={copy("faq.close.h2")}>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {closeLinks.map((link) => (
            <TrackedLink key={link.href} href={link.href} section="faq_close" className="btn-outline">
              {link.label}
            </TrackedLink>
          ))}
        </div>
      </CloseBand>
    </PageShell>
  );
}
