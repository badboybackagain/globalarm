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
import { ButtonLink } from "@/components/ui/button-link";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { NavDivision, NavLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";

const toggleStyle =
  "-mr-3 inline-flex h-12 items-center gap-3 px-3 font-bold focus-visible:outline-2 focus-visible:outline-ring";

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
      <DialogTrigger className={`${toggleStyle} lg:hidden`}>
        Menu
        <span
          aria-hidden="true"
          className="h-2.5 w-6 border-y-2 border-current"
        />
      </DialogTrigger>
      <DialogContent className="lg:hidden">
        <DialogTitle className="sr-only">Menu</DialogTitle>
        <div className="sticky top-0 z-10 flex h-19 items-center justify-between bg-background px-gutter">
          <span onClickCapture={close}>
            <Logo />
          </span>
          <DialogClose className={toggleStyle}>
            Close
            <span aria-hidden="true" className="relative size-5">
              <span className="absolute inset-x-0 top-1/2 h-0.5 rotate-45 bg-current" />
              <span className="absolute inset-x-0 top-1/2 h-0.5 -rotate-45 bg-current" />
            </span>
          </DialogClose>
        </div>
        <nav aria-label="Main" className="px-gutter pt-4 pb-10">
          <Accordion>
            {expertise.map((division) => (
              <AccordionItem key={division.href} value={division.href}>
                <AccordionTrigger className="text-xl tracking-tight">
                  {division.label}
                </AccordionTrigger>
                <AccordionContent>
                  <ul>
                    <li>
                      <Link
                        href={division.href}
                        onClick={close}
                        className="flex min-h-11 items-center font-bold text-link"
                      >
                        Overview
                      </Link>
                    </li>
                    {division.services.map((service) => (
                      <li key={service.href}>
                        <Link
                          href={service.href}
                          onClick={close}
                          className="flex min-h-11 items-center"
                        >
                          {service.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <ul className="mt-6 grid grid-cols-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="flex min-h-12 items-center text-xl font-medium tracking-tight"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="/contact"
            onClick={close}
            className="mt-8 w-full justify-between"
          >
            Discuss your requirement
          </ButtonLink>
          <p className="mt-6">
            <a
              href={siteConfig.phones[0].href}
              className="inline-flex min-h-11 items-center"
            >
              {siteConfig.phones[0].label}
            </a>
          </p>
        </nav>
      </DialogContent>
    </Dialog>
  );
}
