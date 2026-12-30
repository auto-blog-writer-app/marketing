import { IntegrationsPage } from "@/components/IntegrationsPage";
import { PageShell } from "@/components/PageShell";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";

export const metadata = buildPageMetadata({
  title: copy("meta.routes.sitesTitle"),
  description: copy("meta.routes.sitesDescription"),
  path: "/integrations",
});

export default function IntegrationsPageRoute() {
  return (
    <PageShell>
      <IntegrationsPage />
    </PageShell>
  );
}
