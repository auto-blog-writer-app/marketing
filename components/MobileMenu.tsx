"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";

import { Button } from "@/components/ui/button";

export type MobileMenuProps = {
  links: Array<{ href: string; label: string }>;
  text: { open: string; close: string; name: string; trial: string };
};

const MobileMenuDialog = dynamic(() => import("@/components/MobileMenuDialog"), { ssr: false });

export function MobileMenu(props: MobileMenuProps) {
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
    <div className="lg:hidden">
      <Button
        ref={trigger}
        variant="outline"
        size="icon"
        aria-label={props.text.open}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu aria-hidden="true" strokeWidth={1.75} />
      </Button>
      {open ? <MobileMenuDialog {...props} onClose={close} /> : null}
    </div>
  );
}
