"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

import type { ConsentText } from "@/components/ConsentBanner";

export type ConsentSettingsText = ConsentText & {
  open: string;
  close: string;
  allowed: string;
  denied: string;
  unset: string;
};

const ConsentSettingsDialog = dynamic(() => import("@/components/ConsentSettingsDialog"), {
  ssr: false,
});

export function ConsentSettings({ text }: { text: ConsentSettingsText }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  // The dialog unmounts on close, so focus is handed back once it is gone.
  const wasOpen = useRef(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (wasOpen.current && !open) {
      trigger.current?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        className="inline-flex min-h-11 cursor-pointer items-center underline underline-offset-4 transition-colors duration-[120ms] hover:text-foreground"
        onClick={() => setOpen(true)}
      >
        {text.open}
      </button>
      {open ? <ConsentSettingsDialog text={text} onClose={close} /> : null}
    </>
  );
}
