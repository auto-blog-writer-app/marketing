import { MapPin, Mail, Phone } from "lucide-react";

import { Navbar } from "@/components/Navbar";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { buildPageMetadata } from "@/lib/seo-metadata";

const title = "Contact | AutoBlogWriter";
const description =
  "Contact the AutoBlogWriter team for API and SDK integration support, plan guidance, or partnership requests.";

export const metadata = buildPageMetadata({
  title,
  description,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <div>
                <p className="text-sm font-medium text-primary mb-3 tracking-wide uppercase">
                  Contact
                </p>
                <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl mb-4">
                  Talk to the team
                </h1>
                <p className="text-text-secondary text-lg max-w-[600px]">
                  Need help evaluating fit, rollout strategy, or plan limits? Send
                  us a message and we will get back to you quickly.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-accent-muted shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm mb-1">Email</h3>
                    <p className="text-text-secondary text-sm">support@autoblogwriter.app</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
