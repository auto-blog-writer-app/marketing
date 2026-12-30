import type { Metadata } from "next";

import { shareImageAlt } from "./copy";

const BRAND_NAME = "AutoBlogWriter";
const SHARE_IMAGE = "/share";

type MetadataOpenGraph = NonNullable<Metadata["openGraph"]>;
type PageType = Extract<
  MetadataOpenGraph,
  { type: string }
>["type"];

type BuildPageMetadataOptions = {
  title: string;
  description: string;
  /** Omit for fallbacks and error pages, which must not claim a canonical address. */
  path?: string;
  type?: PageType;
};

function normalizeBrandCasing(value: string): string {
  return value.replace(/\bAutoblogwriter\b/g, BRAND_NAME);
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: BuildPageMetadataOptions): Metadata {
  const normalizedTitle = normalizeBrandCasing(title);
  const normalizedDescription = normalizeBrandCasing(description);
  return {
    title: normalizedTitle,
    description: normalizedDescription,
    ...(path ? { alternates: { canonical: path } } : {}),
    openGraph: {
      title: normalizedTitle,
      description: normalizedDescription,
      ...(path ? { url: path } : {}),
      siteName: BRAND_NAME,
      type,
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: shareImageAlt() }],
    },
    twitter: {
      card: "summary_large_image",
      title: normalizedTitle,
      description: normalizedDescription,
      images: [SHARE_IMAGE],
    },
  };
}

function normalizeTitleField(
  title: Metadata["title"],
): Metadata["title"] | undefined {
  if (!title) {
    return title;
  }

  if (typeof title === "string") {
    return normalizeBrandCasing(title);
  }

  if ("default" in title) {
    return {
      ...title,
      default: normalizeBrandCasing(title.default),
      template: normalizeBrandCasing(title.template),
    };
  }

  if ("template" in title) {
    return {
      ...title,
      absolute: normalizeBrandCasing(title.absolute),
      template: title.template
        ? normalizeBrandCasing(title.template)
        : title.template,
    };
  }

  return {
    ...title,
    absolute: normalizeBrandCasing(title.absolute),
  };
}

export function normalizeGeneratedMetadata(metadata: Metadata): Metadata {
  const normalizedTwitter = metadata.twitter
    ? (() => {
        const baseTwitter = {
          ...metadata.twitter,
          title:
            typeof metadata.twitter.title === "string"
              ? normalizeBrandCasing(metadata.twitter.title)
              : metadata.twitter.title,
          description:
            typeof metadata.twitter.description === "string"
              ? normalizeBrandCasing(metadata.twitter.description)
              : metadata.twitter.description,
        };

        if ("card" in metadata.twitter) {
          return {
            ...baseTwitter,
            card: metadata.twitter.card ?? "summary_large_image",
          };
        }

        return baseTwitter;
      })()
    : metadata.twitter;

  return {
    ...metadata,
    title: normalizeTitleField(metadata.title),
    description:
      typeof metadata.description === "string"
        ? normalizeBrandCasing(metadata.description)
        : metadata.description,
    openGraph: metadata.openGraph
      ? {
          ...metadata.openGraph,
          title:
            typeof metadata.openGraph.title === "string"
              ? normalizeBrandCasing(metadata.openGraph.title)
              : metadata.openGraph.title,
          description:
            typeof metadata.openGraph.description === "string"
              ? normalizeBrandCasing(metadata.openGraph.description)
              : metadata.openGraph.description,
          siteName: BRAND_NAME,
        }
      : metadata.openGraph,
    twitter: normalizedTwitter,
  };
}
