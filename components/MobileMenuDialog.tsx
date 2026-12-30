"use client";

import { useEffect } from "react";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { X } from "lucide-react";

import type { MobileMenuProps } from "@/components/MobileMenu";
import { SignupLink, TrackedLink } from "@/components/TrackedLink";
import { Button } from "@/components/ui/button";

export default function MobileMenuDialog({
  links,
  text,
  onClose,
}: MobileMenuProps & { onClose: () => void }) {
  // The drawer does not exist from 1024 up, so close it if the window grows.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const closeWhenWide = () => {
      if (wide.matches) {
        onClose();
      }
    };
    wide.addEventListener("change", closeWhenWide);
    return () => wide.removeEventListener("change", closeWhenWide);
  }, [onClose]);

  return (
    <Dialog open onClose={onClose} className="relative z-50">
      <DialogPanel className="fixed inset-0 overflow-y-auto bg-background">
        <div className="wrap flex min-h-17 flex-row-reverse items-center justify-between border-b border-border">
          <Button variant="outline" size="icon" aria-label={text.close} onClick={onClose}>
            <X aria-hidden="true" strokeWidth={1.75} />
          </Button>
          <DialogTitle className="font-medium">{text.name}</DialogTitle>
        </div>
        <div className="wrap py-4">
          <ul>
            {links.map((link) => (
              <li key={link.href} className="border-b border-border">
                <TrackedLink
                  href={link.href}
                  section="navbar"
                  position="mobile_navbar"
                  className="flex min-h-14 items-center font-display text-2xl font-semibold tracking-[-0.025em]"
                  onClick={onClose}
                >
                  {link.label}
                </TrackedLink>
              </li>
            ))}
          </ul>
          <Button className="mt-6 w-full" asChild>
            <SignupLink
              plan="starter"
              section="navbar"
              position="mobile_navbar_signup"
              onClick={onClose}
            >
              {text.trial}
            </SignupLink>
          </Button>
        </div>
      </DialogPanel>
    </Dialog>
  );
}
