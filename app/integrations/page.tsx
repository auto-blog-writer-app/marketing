import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IntegrationsPage } from "@/components/IntegrationsPage";

export const metadata: Metadata = {
  title: "Autoblogwriter | Integrations",
  description:
    "Connect Autoblogwriter to WordPress today and see the CMS integrations coming next.",
  alternates: {
    canonical: "/integrations",
  },
  openGraph: {
    title: "Autoblogwriter | Integrations",
    description:
      "Connect Autoblogwriter to WordPress today and see the CMS integrations coming next.",
    url: "/integrations",
    siteName: "Autoblogwriter",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Autoblogwriter | Integrations",
    description:
      "Connect Autoblogwriter to WordPress today and see the CMS integrations coming next.",
    images: ["/og-image.png"],
  },
};

export default function IntegrationsPageRoute() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <IntegrationsPage />
      <Footer />
    </div>
  );
}
