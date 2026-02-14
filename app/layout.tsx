import type { Metadata } from "next";
import { Outfit, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "@autoblogwriter/sdk/styles.css";
import "./globals.css";
import { createAutoBlogWriterFromEnv } from "@autoblogwriter/sdk";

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

export const metadata: Metadata = {
  title: "Autoblogwriter — Stop writing blog posts. Start ranking for them.",
  description:
    "AI-generated posts, automatic scheduling, and built-in SEO — delivered through a simple React SDK. Your blog runs itself.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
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
        {children}
      </body>
    </html>
  );
}
