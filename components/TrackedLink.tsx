"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

import { useConsent } from "@/lib/consent";
import { getSignupUrl, type SignupPlan } from "@/lib/links";
import {
  trackMarketingEvent,
  type MarketingEventName,
  type MarketingEventProperties,
} from "@/lib/marketingAnalytics";

type TrackedLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  section: string;
  position?: string;
  event?: MarketingEventName;
  eventProperties?: MarketingEventProperties;
  children: ReactNode;
};

export function TrackedLink({
  href,
  section,
  position = section,
  event = "marketing_nav_clicked",
  eventProperties,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  const linkProps = {
    ...props,
    href,
    onClick: (click: React.MouseEvent<HTMLAnchorElement>) => {
      trackMarketingEvent(event, {
        section,
        position,
        cta_destination: href,
        cta_label: typeof children === "string" ? children : undefined,
        ...eventProperties,
      });
      onClick?.(click);
    },
  };

  return href.startsWith("/") ? (
    <Link {...linkProps}>{children}</Link>
  ) : (
    <a {...linkProps}>{children}</a>
  );
}

type SignupLinkProps = Omit<TrackedLinkProps, "href"> & { plan: SignupPlan };

/** Sign-up link for a plan. Campaign parameters are added only after consent. */
export function SignupLink({ plan, event = "marketing_cta_clicked", ...props }: SignupLinkProps) {
  const attribution = useConsent() === "accepted";
  return <TrackedLink {...props} event={event} href={getSignupUrl(plan, { attribution })} />;
}
