import type { Metadata } from "next";
import { Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";

import { createAutoBlogWriterFromEnv } from "@autoblogwriter/sdk";
import "@autoblogwriter/sdk/styles.css";

import { ConsentBanner } from "@/components/ConsentBanner";
import { MotionRoot } from "@/components/MotionRoot";
import { PostHogProvider } from "@/components/PostHogProvider";
import { consentBootstrapScript } from "@/lib/consent-bootstrap";
import { consentText } from "@/lib/consent-text";
import { copy } from "@/lib/copy";
import { buildPageMetadata } from "@/lib/seo-metadata";
import "./globals.css";

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: "600",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
});

const { siteUrl } = createAutoBlogWriterFromEnv();

// No canonical here: a fallback must never point another page at the home page.
export const metadata: Metadata = {
  ...buildPageMetadata({
    title: copy("meta.default.title"),
    description: copy("meta.default.description"),
  }),
  metadataBase: new URL(siteUrl),
  applicationName: "AutoBlogWriter",
  authors: [{ name: "AutoBlogWriter Team" }],
  creator: "AutoBlogWriter",
  publisher: "AutoBlogWriter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // The inline script adds data-consent before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: consentBootstrapScript }} />
      </head>
      <body
        className={`${interTight.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <a
          href="#main-content"
          className="type-small fixed top-2 left-2 z-50 -translate-y-24 rounded-lg border border-input bg-surface-2 px-4 py-3 font-medium focus:translate-y-0"
        >
          {copy("nav.bar.skip")}
        </a>
        <ConsentBanner text={consentText()} />
        <PostHogProvider>{children}</PostHogProvider>
        <MotionRoot />
      </body>
    </html>
  );
}
