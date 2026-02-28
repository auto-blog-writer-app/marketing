"use client";

import * as React from "react";
import Link from "next/link";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

import { Button } from "@/components/ui/button";
import { trackMarketingEvent } from "@/lib/marketingAnalytics";
import { getLoginUrl, getSignupUrl } from "@/lib/links";

const productLinks = [
  {
    href: "/overview",
    label: "Overview",
    description: "Understand the publishing workflow end to end.",
  },
  {
    href: "/architecture",
    label: "Architecture",
    description: "See the system design behind automated SEO execution.",
  },
  {
    href: "/agentic-workflows",
    label: "Agentic Workflows",
    description: "Design, validate, and run autonomous SEO workflows.",
  },
  {
    href: "/integrations",
    label: "Integrations",
    description: "Connect CMS, analytics, and distribution tooling.",
  },
  {
    href: "/changelog",
    label: "Changelog",
    description: "Track product updates, releases, and improvements.",
  },
] as const;

const navLinks = [
  { href: "/use-cases", label: "Use Cases" },
  { href: "/pricing", label: "Pricing" },
  
  { href: "/blog", label: "Blog" },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const loginHref = getLoginUrl();
  const signupHref = getSignupUrl();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.04)] backdrop-blur-sm">
      <nav aria-label="Global" className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex lg:flex-1">
          <Link href="/" className="flex items-center gap-1.5">
          <span className="font-display text-xl font-bold text-foreground tracking-tight">autoblogwriter</span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-foreground"
          >
            <span className="sr-only">Open main menu</span>
            <Bars3Icon aria-hidden="true" className="size-6" />
          </button>
        </div>

        <PopoverGroup className="hidden lg:flex lg:items-center lg:gap-x-8">
          <Popover className="relative">
            <PopoverButton
              className="flex items-center gap-x-1 text-sm font-medium text-foreground transition-colors hover:text-primary"
              onClick={() => {
                trackMarketingEvent("marketing_nav_clicked", {
                  section: "navbar",
                  position: "navbar_product",
                  cta_label: "Product",
                  cta_destination: "/overview",
                });
              }}
            >
              Product
              <ChevronDownIcon aria-hidden="true" className="size-4 text-text-tertiary" />
            </PopoverButton>

            <PopoverPanel
              transition
              className="absolute left-1/2 z-20 mt-3 w-screen max-w-md -translate-x-1/2 rounded-2xl border border-border bg-card p-2 shadow-[0_12px_40px_rgba(0,0,0,0.09)] transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
            >
              <div className="space-y-1">
                {productLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block rounded-xl px-3 py-2.5 hover:bg-surface-1"
                    onClick={() => {
                      trackMarketingEvent("marketing_nav_clicked", {
                        section: "navbar",
                        position: "navbar_product_item",
                        cta_label: item.label,
                        cta_destination: item.href,
                      });
                    }}
                  >
                    <p className="text-sm font-medium text-foreground">{item.label}</p>
                    <p className="mt-0.5 text-xs leading-5 text-text-secondary">{item.description}</p>
                  </Link>
                ))}
              </div>
            </PopoverPanel>
          </Popover>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
              onClick={() => {
                trackMarketingEvent("marketing_nav_clicked", {
                  section: "navbar",
                  position: "navbar_link",
                  cta_label: link.label,
                  cta_destination: link.href,
                });
              }}
            >
              {link.label}
            </Link>
          ))}
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-end lg:gap-5">
          <Link
            href={loginHref}
            className="text-sm font-medium text-text-secondary transition-colors hover:text-foreground"
            onClick={() => {
              trackMarketingEvent("marketing_nav_clicked", {
                section: "navbar",
                position: "navbar_login",
                cta_label: "Login",
                cta_destination: loginHref,
              });
            }}
          >
            Login
          </Link>
          <Button variant="accent" size="sm" className="rounded-2xl px-4" asChild>
            <Link
              href={signupHref}
              onClick={() => {
                trackMarketingEvent("marketing_cta_clicked", {
                  section: "navbar",
                  position: "navbar_signup",
                  cta_label: "Start Free",
                  cta_destination: signupHref,
                });
              }}
            >
              Start Free
            </Link>
          </Button>
        </div>
      </nav>

      <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
        <div className="fixed inset-0 z-40 bg-black/20" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto border-l border-border bg-background p-6 shadow-xl sm:max-w-sm">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-1.5" onClick={() => setMobileMenuOpen(false)}>
              <span className="font-display text-xl font-bold tracking-tight text-foreground">AutoBlogWriter</span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-foreground"
            >
              <span className="sr-only">Close menu</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>

          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-border">
              <div className="space-y-2 py-6">
                <Disclosure as="div" className="-mx-3 rounded-lg">
                  <DisclosureButton
                    className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-sm font-medium text-foreground hover:bg-surface-1"
                    onClick={() => {
                      trackMarketingEvent("marketing_nav_clicked", {
                        section: "navbar",
                        position: "mobile_navbar_product",
                        cta_label: "Product",
                        cta_destination: "/overview",
                      });
                    }}
                  >
                    Product
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="size-5 flex-none text-text-tertiary transition group-data-[open]:rotate-180"
                    />
                  </DisclosureButton>
                  <DisclosurePanel className="mt-1 space-y-1">
                    {productLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 hover:bg-surface-1"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          trackMarketingEvent("marketing_nav_clicked", {
                            section: "navbar",
                            position: "mobile_navbar_product_item",
                            cta_label: item.label,
                            cta_destination: item.href,
                          });
                        }}
                      >
                        <p className="text-sm font-medium text-foreground">{item.label}</p>
                        <p className="mt-0.5 text-xs leading-5 text-text-secondary">{item.description}</p>
                      </Link>
                    ))}
                  </DisclosurePanel>
                </Disclosure>

                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="-mx-3 block rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-surface-1"
                    onClick={() => {
                      setMobileMenuOpen(false);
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
              </div>

              <div className="space-y-3 py-6">
                <Link
                  href={loginHref}
                  className="-mx-3 block rounded-lg px-3 py-2 text-sm font-medium text-text-secondary hover:bg-surface-1 hover:text-foreground"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    trackMarketingEvent("marketing_nav_clicked", {
                      section: "navbar",
                      position: "mobile_navbar_login",
                      cta_label: "Login",
                      cta_destination: loginHref,
                    });
                  }}
                >
                  Login
                </Link>

                <Button variant="accent" asChild className="w-full rounded-2xl">
                  <Link
                    href={signupHref}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      trackMarketingEvent("marketing_cta_clicked", {
                        section: "navbar",
                        position: "mobile_navbar_signup",
                        cta_label: "Start Free",
                        cta_destination: signupHref,
                      });
                    }}
                  >
                    Start Free
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
