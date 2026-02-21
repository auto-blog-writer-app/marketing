import type { Metadata } from "next";
import { Outfit, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";

import { createAutoBlogWriterFromEnv } from "@autoblogwriter/sdk";
import "@autoblogwriter/sdk/styles.css";

import { PostHogProvider } from "@/components/PostHogProvider";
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

const siteTitle = "Autoblogwriter | Automated SEO Infrastructure for SaaS";

const siteDescription =
  "Automate structured SEO execution for your SaaS. Generate content, enforce metadata and schema, schedule publishing, and build compounding organic traffic without manual workflows.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  applicationName: "Autoblogwriter",
  authors: [{ name: "Autoblogwriter Team" }],
  creator: "Autoblogwriter",
  publisher: "Autoblogwriter",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "seo automation for saas",
    "programmatic seo",
    "automated blog publishing",
    "structured seo workflows",
    "saas organic growth",
    "managed content layer",
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: "Autoblogwriter",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-93YYK3V492"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-93YYK3V492');
          `}
        </Script>
      </head>
      <body
        className={`${outfit.variable} ${instrumentSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <PostHogProvider>{children}</PostHogProvider>
      </body>
    </html>
  );
}
