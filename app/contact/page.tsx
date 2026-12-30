import { Mail } from "lucide-react";

import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { PageShell } from "@/components/PageShell";
import { PhotoSlot } from "@/components/PhotoSlot";
import { WebsiteScreen } from "@/components/ProductStudio";
import { TrackedLink } from "@/components/TrackedLink";
import { copy } from "@/lib/copy";
import { SUPPORT_EMAIL } from "@/lib/links";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.contactTitle"),
  description: copy("meta.routes.contactDescription"),
  path: "/contact",
});

const formText = {
  title: copy("contact.form.h2"),
  hint: copy("contact.form.hint"),
  name: copy("contact.form.name"),
  email: copy("contact.form.email"),
  message: copy("contact.form.message"),
  privacy: copy("contact.form.privacy"),
  privacyLink: copy("footer.links.privacy"),
  submit: copy("contact.form.submit"),
  sending: copy("contact.status.sending"),
  sent: copy("contact.status.sent"),
  failed: copy("contact.status.failed"),
  retry: copy("contact.status.retry"),
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        title={copy("contact.intro.h1")}
        lead={copy("contact.intro.lead")}
        visual={<ContactForm text={formText} />}
      >
        <p className="mt-8 font-medium">{copy("contact.intro.email")}</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a href={`mailto:${SUPPORT_EMAIL}`} className="btn-outline">
            <Mail aria-hidden="true" className="size-4.5 text-text-secondary" />
            {SUPPORT_EMAIL}
          </a>
          <TrackedLink href="/faq" section="contact" className="btn-outline">
            {copy("nav.bar.faq")}
          </TrackedLink>
        </div>
        <PhotoSlot id="contact" sizes="(min-width: 75rem) 35rem, 92vw" className="mt-12 hidden lg:block">
          <WebsiteScreen className="absolute top-12 right-0 left-12 rounded-r-none border-r-0" />
        </PhotoSlot>
      </PageHero>
    </PageShell>
  );
}
