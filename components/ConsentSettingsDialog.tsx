"use client";

import { useState } from "react";
import Link from "next/link";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X } from "lucide-react";

import { ConsentButtons } from "@/components/ConsentBanner";
import type { ConsentSettingsText } from "@/components/ConsentSettings";
import { Button } from "@/components/ui/button";
import { setConsent, useConsent } from "@/lib/consent";

export default function ConsentSettingsDialog({
  text,
  onClose,
}: {
  text: ConsentSettingsText;
  onClose: () => void;
}) {
  const consent = useConsent();
  const [saved, setSaved] = useState(false);
  const status = { accepted: text.allowed, declined: text.denied, unknown: text.unset }[consent];

  return (
    <Dialog open onClose={onClose} className="relative z-50">
      <div aria-hidden="true" className="fixed inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="fixed inset-0 flex items-center justify-center p-5">
        <DialogPanel className="max-h-full w-full max-w-lg overflow-y-auto panel border-[var(--window-line)] bg-surface-2 p-6 lg:p-8">
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="type-h3">{text.open}</DialogTitle>
            <Button variant="outline" size="icon" aria-label={text.close} onClick={onClose}>
              <X aria-hidden="true" strokeWidth={1.75} />
            </Button>
          </div>
          <p className="type-body mt-4 text-text-secondary">
            {text.body}{" "}
            <Link
              href="/privacy"
              className="font-medium text-primary underline underline-offset-4"
              onClick={onClose}
            >
              {text.privacy}
            </Link>
          </p>
          <p className="type-body mt-4 font-medium">{status}</p>
          <div className="mt-4">
            <ConsentButtons
              text={text}
              onChoose={(choice) => {
                setConsent(choice);
                setSaved(true);
              }}
            />
          </div>
          <p role="status" className="type-small mt-3 min-h-[1.3125rem] text-text-secondary">
            {saved ? text.saved : ""}
          </p>
        </DialogPanel>
      </div>
    </Dialog>
  );
}
