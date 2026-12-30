"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";

const FORM_ENDPOINT = "https://formspree.io/f/xnqgwego";

export type ContactFormText = {
  title: string;
  hint: string;
  name: string;
  email: string;
  message: string;
  privacy: string;
  privacyLink: string;
  submit: string;
  sending: string;
  sent: string;
  failed: string;
  retry: string;
};

type Status = "idle" | "sending" | "sent" | "failed";

export function ContactForm({ text }: { text: ContactFormText }) {
  const [status, setStatus] = useState<Status>("idle");
  const inFlight = useRef(false);
  const alert = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "failed") {
      alert.current?.focus();
    }
  }, [status]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) {
      return;
    }
    inFlight.current = true;
    setStatus("sending");

    const form = event.currentTarget;
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!response.ok) {
        throw new Error("The form service did not confirm the message");
      }
      form.reset();
      setStatus("sent");
      trackMarketingEvent("marketing_contact_form_submitted", {
        section: "contact",
        position: "contact_form",
      });
    } catch {
      setStatus("failed");
    } finally {
      inFlight.current = false;
    }
  };

  const buttonLabel = { idle: text.submit, sent: text.submit, sending: text.sending, failed: text.retry };

  return (
    <Card className="p-6 lg:p-9">
      <h2 className="type-h3">{text.title}</h2>
      <p className="type-small mt-2 text-text-secondary">{text.hint}</p>
      {/* The action and method keep the form usable before the script loads. */}
      <form className="mt-6 grid gap-5" action={FORM_ENDPOINT} method="POST" onSubmit={submit}>
        <div className="grid gap-2">
          <Label htmlFor="name">{text.name}</Label>
          <Input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">{text.email}</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="message">{text.message}</Label>
          <Textarea id="message" name="message" required />
        </div>
        {/* Spam trap */}
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="type-small text-text-secondary">
          {text.privacy}{" "}
          <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">
            {text.privacyLink}
          </Link>
        </p>
        <Button type="submit" className="w-full" aria-disabled={status === "sending"}>
          {buttonLabel[status]}
        </Button>
        <div className="type-small min-h-[1.3125rem]">
          <p role="status">{status === "sent" ? text.sent : ""}</p>
          {status === "failed" ? (
            <p ref={alert} role="alert" tabIndex={-1} className="border-l-2 border-primary pl-3 font-medium">
              {text.failed}
            </p>
          ) : null}
        </div>
      </form>
    </Card>
  );
}
