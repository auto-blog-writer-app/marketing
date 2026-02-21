"use client";

import * as React from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getLoginUrl, getSignupUrl } from "@/lib/links";

const navLinks = [
  { href: "/#features", label: "Features" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/integrations", label: "Integrations" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 1]);
  const borderOpacity = useTransform(scrollY, [0, 100], [0, 0.06]);

  const loginHref = getLoginUrl();
  const signupHref = getSignupUrl();

  return (
    <motion.header
      className="fixed top-0 z-50 w-full"
      style={{
        backgroundColor: useTransform(bgOpacity, (v) => `rgba(250, 250, 248, ${v * 0.85})`),
        backdropFilter: useTransform(bgOpacity, (v) => `blur(${v * 12}px)`),
        WebkitBackdropFilter: useTransform(bgOpacity, (v) => `blur(${v * 12}px)`),
        borderBottom: useTransform(borderOpacity, (v) => `1px solid rgba(0, 0, 0, ${v})`),
      }}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-1.5">
          <span className="font-display text-xl font-bold text-foreground tracking-tight">autoblogwriter</span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
              onClick={() => {
                trackMarketingEvent("marketing_nav_clicked", {
                  section: "navbar",
                  position: "navbar",
                  cta_label: link.label,
                  cta_destination: link.href,
                });
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost-dark" size="sm" asChild>
            <Link
              href={loginHref}
              onClick={() => {
                trackMarketingEvent("marketing_nav_clicked", {
                  section: "navbar",
                  position: "navbar_login",
                  cta_label: "Log in",
                  cta_destination: loginHref,
                });
              }}
            >
              Log in
            </Link>
          </Button>
          <Button variant="accent" size="sm" asChild>
            <Link
              href={signupHref}
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "navbar",
                  position: "navbar_signup",
                  cta_label: "Start Free Trial",
                  cta_destination: signupHref,
                });
              }}
            >
              Start Free Trial
            </Link>
          </Button>
        </div>

        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost-dark" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-surface-1 border-border">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-6 py-4">
                <Link href="/" className="flex items-center gap-1.5" onClick={() => setIsOpen(false)}>
                  <span className="font-display text-xl font-bold text-foreground tracking-tight">autoblogwriter</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
                      onClick={() => {
                        setIsOpen(false);
                        trackMarketingEvent("marketing_nav_clicked", {
                          section: "navbar",
                          position: "mobile_navbar",
                          cta_label: link.label,
                          cta_destination: link.href,
                        });
                      }}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="flex flex-col gap-2 mt-4">
                    <Button variant="ghost-dark" asChild className="w-full justify-start">
                      <Link
                        href={loginHref}
                        onClick={() => {
                          setIsOpen(false);
                          trackMarketingEvent("marketing_nav_clicked", {
                            section: "navbar",
                            position: "mobile_navbar_login",
                            cta_label: "Log in",
                            cta_destination: loginHref,
                          });
                        }}
                      >
                        Log in
                      </Link>
                    </Button>
                    <Button variant="accent" asChild className="w-full">
                      <Link
                        href={signupHref}
                        onClick={() => {
                          setIsOpen(false);
                          trackMarketingEvent("marketing_cta_clicked", {
                            section: "navbar",
                            position: "mobile_navbar_signup",
                            cta_label: "Start Free Trial",
                            cta_destination: signupHref,
                          });
                        }}
                      >
                        Start Free Trial
                      </Link>
                    </Button>
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}
