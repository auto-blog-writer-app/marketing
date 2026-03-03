import type { Metadata } from "next";
import { Outfit, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";

import { createAutoBlogWriterFromEnv } from "@autoblogwriter/sdk";
import "@autoblogwriter/sdk/styles.css";

import { PostHogProvider } from "@/components/PostHogProvider";
import { buildPageMetadata } from "@/lib/seo-metadata";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const { siteUrl } = createAutoBlogWriterFromEnv();

const siteTitle = "AutoBlogWriter | Agentic SEO Workflows for Developer Teams";

const siteDescription =
  "AutoBlogWriter gives engineering teams agentic SEO infrastructure: prompt-driven generation, metadata and schema enforcement, publishing workflows, and indexing-ready delivery.";

const ga4Id = process.env.NEXT_PUBLIC_GA4_ID?.trim();
const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const googleTagLoaderId = googleAdsId || ga4Id;
const linkedDomains = ["autoblogwriter.app", "app.autoblogwriter.app"];

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: siteTitle,
    description: siteDescription,
    path: "/",
  }),
  metadataBase: new URL(siteUrl),
  applicationName: "AutoBlogWriter",
  authors: [{ name: "AutoBlogWriter Team" }],
  creator: "AutoBlogWriter",
  publisher: "AutoBlogWriter",
  keywords: [
    "developer content platform",
    "agentic seo",
    "agentic workflows",
    "api first blog platform",
    "react sdk publishing",
    "content infrastructure",
    "seo automation for developers",
    "programmatic seo",
    "blog api",
    "automated blog publishing",
    "metadata and schema automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {googleTagLoaderId ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${googleTagLoaderId}`}
              strategy="afterInteractive"
            />
            <Script id="google-tag-bootstrap" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                window.gtag = window.gtag || function(){dataLayer.push(arguments);};
                gtag('js', new Date());
                gtag('consent', 'default', {
                  ad_storage: 'granted',
                  ad_user_data: 'granted',
                  ad_personalization: 'granted',
                  analytics_storage: 'granted'
                });
                gtag('set', 'linker', { domains: ${JSON.stringify(linkedDomains)} });
                ${ga4Id ? `gtag('config', '${ga4Id}', { linker: { domains: ${JSON.stringify(linkedDomains)} } });` : ""}
                ${googleAdsId ? `gtag('config', '${googleAdsId}', { allow_enhanced_conversions: true, linker: { domains: ${JSON.stringify(linkedDomains)} } });` : ""}
              `}
            </Script>
          </>
        ) : null}
      </head>
      <body
        className={`${outfit.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
