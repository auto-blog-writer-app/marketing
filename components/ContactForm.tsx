"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

export function ContactForm() {
  return (
    <div className="w-full max-w-lg mx-auto rounded-2xl border border-border bg-surface-2 p-8">
      <h3 className="font-display text-xl font-bold mb-1">Send us a message</h3>
      <p className="text-sm text-text-secondary mb-6">We usually respond within 24 hours.</p>
      <form
        className="grid gap-5"
        action="https://formspree.io/f/xnqgwego"
        method="POST"
        onSubmit={() => {
          trackMarketingEvent("marketing_contact_form_submitted", {
            section: "contact",
            position: "contact_form",
            cta_label: "Send Message",
          });
        }}
      >
        <div className="grid gap-2">
          <Label htmlFor="name" className="text-sm text-text-secondary">
            Name
          </Label>
          <Input
            id="name"
            name="name"            // ✅ REQUIRED
            required               // ✅ recommended
            placeholder="John Doe"
            className="bg-background border-border text-foreground placeholder:text-text-tertiary"
          />
        </div>
      
        <div className="grid gap-2">
          <Label htmlFor="email" className="text-sm text-text-secondary">
            Email
          </Label>
          <Input
            id="email"
            name="email"           // ✅ REQUIRED
            type="email"
            required
            placeholder="john@example.com"
            className="bg-background border-border text-foreground placeholder:text-text-tertiary"
          />
        </div>
      
        <div className="grid gap-2">
          <Label htmlFor="message" className="text-sm text-text-secondary">
            Message
          </Label>
          <Textarea
            id="message"
            name="message"         // ✅ REQUIRED
            required
            placeholder="How can we help you?"
            className="min-h-[120px] bg-background border-border text-foreground placeholder:text-text-tertiary"
          />
        </div>
      
        {/* Optional spam trap */}
        <input type="text" name="_gotcha" className="hidden" />
      
        <Button variant="accent" type="submit" className="w-full">
          Send Message
        </Button>
      </form>
    </div>
  );
}
