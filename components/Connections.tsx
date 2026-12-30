import { TrackedLink } from "@/components/TrackedLink";
import { copy, releaseCopy } from "@/lib/copy";
import { platforms } from "@/lib/platforms";

export const connectionRows: Array<{ id: string; label: string; body: string }> = [
  { id: "wordpress", label: platforms.wordpress, body: copy("sites.list.wordpress") },
  { id: "shopify", label: platforms.shopify, body: copy("sites.list.shopify") },
  { id: "analytics", label: platforms.analytics, body: copy("sites.list.analytics") },
  { id: "custom", label: copy("sites.list.customLabel"), body: copy("sites.list.customBody") },
  {
    id: "unsupported",
    label: copy("shared.action.notConnected"),
    body: copy("sites.list.unsupported"),
  },
];

/** Where posts go, on one quiet line. These are platforms, not customers or partners. */
export function Connections() {
  const otherBuilders = releaseCopy("next.sites.line");

  return (
    <section className="relative border-y border-border bg-background">
      <div className="wrap type-small flex flex-col gap-x-10 gap-y-2 py-6 text-text-secondary lg:flex-row lg:items-center lg:justify-between lg:py-5">
        <dl className="flex flex-col gap-x-10 gap-y-2 lg:flex-row">
          <div className="flex flex-wrap gap-x-4">
            <dt>{copy("home.compatibility.publish")}</dt>
            <dd className="flex gap-4 font-medium text-foreground">
              <span>{platforms.wordpress}</span>
              <span>{platforms.shopify}</span>
            </dd>
          </div>
          <div className="flex flex-wrap gap-x-4">
            <dt>{copy("home.compatibility.measure")}</dt>
            <dd className="font-medium text-foreground">{platforms.analytics}</dd>
          </div>
        </dl>
        <TrackedLink href="/integrations" section="compatibility" className="text-link">
          {copy("shared.action.fit")}
        </TrackedLink>
      </div>
      {otherBuilders ? (
        <div className="wrap">
          <p className="type-small border-t border-border py-5 text-text-secondary">{otherBuilders}</p>
        </div>
      ) : null}
    </section>
  );
}
