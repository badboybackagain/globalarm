"use client";

import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/layout/logo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Arrow } from "@/components/ui/arrow";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { NavDivision, NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const toggle =
  "inline-flex h-full items-center gap-3.5 px-gutter font-bold focus-visible:outline-2 focus-visible:-outline-offset-4";
const large =
  "text-[clamp(1.5rem,1.1rem+1.7vw,2rem)] leading-tight font-medium tracking-[-0.03em]";
const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight";

export function MobileMenu({
  expertise,
  links,
}: {
  expertise: NavDivision[];
  links: NavLink[];
}) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        className={cn(toggle, "focus-visible:outline-ring lg:hidden")}
      >
        Menu
        {/* Two rising steps, from the corner of the logo. */}
        <span aria-hidden="true" className="grid w-6 gap-1.5">
          <span className="ml-2 h-0.5 bg-current" />
          <span className="h-0.5 bg-current" />
        </span>
      </DialogTrigger>
      <DialogContent className="bg-surface-ink text-surface-ink-foreground lg:hidden">
        <DialogTitle className="sr-only">Menu</DialogTitle>
        <div className="flex min-h-full flex-col">
          <div className="sticky top-0 z-10 flex h-18 shrink-0 items-stretch justify-between bg-surface-ink pl-gutter">
            <span onClickCapture={close} className="flex items-center">
              <Logo reversed />
            </span>
            <DialogClose
              className={cn(toggle, "focus-visible:outline-highlight")}
            >
              Close
              <span aria-hidden="true" className="relative size-5">
                <span className="absolute inset-x-0 top-1/2 h-0.5 rotate-45 bg-current" />
                <span className="absolute inset-x-0 top-1/2 h-0.5 -rotate-45 bg-current" />
              </span>
            </DialogClose>
          </div>
          <nav aria-label="Main" className="grow px-gutter pt-4 pb-10">
            <Accordion className="border-t border-surface-ink-border">
              {expertise.map((division) => (
                <AccordionItem
                  key={division.href}
                  value={division.href}
                  className="border-surface-ink-border"
                >
                  <AccordionTrigger
                    className={cn(
                      large,
                      "py-4 hover:text-highlight focus-visible:outline-highlight data-panel-open:text-highlight",
                    )}
                  >
                    {division.label}
                  </AccordionTrigger>
                  <AccordionContent>
                    <ul>
                      {[
                        ...division.services,
                        { href: division.href, label: "Overview" },
                      ].map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            onClick={close}
                            className={cn(
                              "flex min-h-12 items-center justify-between text-lg",
                              focus,
                            )}
                          >
                            {link.label}
                            <Arrow className="text-highlight" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <ul className="mt-8 grid grid-cols-2 gap-x-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className={cn("flex min-h-12 items-center text-xl", focus)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={siteConfig.phones[0].href}
              className={cn(
                "mt-6 inline-flex min-h-11 items-center text-surface-ink-muted",
                focus,
              )}
            >
              {siteConfig.phones[0].label}
            </a>
          </nav>
          <Link
            href="/contact"
            onClick={close}
            className="sticky bottom-0 flex min-h-18 shrink-0 items-center justify-between bg-highlight px-gutter text-lg font-bold text-highlight-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current"
          >
            Discuss your requirement
            <Arrow className="size-5" />
          </Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
