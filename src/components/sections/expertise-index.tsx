"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Arrow } from "@/components/ui/arrow";
import { photos, type PhotoKey } from "@/content/photos";

export type IndexArea = {
  slug: string;
  name: string;
  summary: string;
  photo: PhotoKey;
  links: { href: string; label: string; summary: string }[];
};

/**
 * All areas in one list, each opening to its photograph and services.
 * Follows the pattern of Shadcn Space accordion-05 (free, MIT), rebuilt on our
 * own accordion and tokens.
 */
export function ExpertiseIndex({ areas }: { areas: IndexArea[] }) {
  return (
    <Accordion
      hiddenUntilFound
      defaultValue={[areas[0].slug]}
      className="border-t"
    >
      {areas.map((area) => (
        <AccordionItem key={area.slug} value={area.slug} id={area.slug}>
          <AccordionTrigger
            heading="h2"
            className="items-center py-6 text-[clamp(1.5rem,1rem+2.1vw,3rem)] leading-[1.08] tracking-[-0.035em] lg:py-7 [&>span]:mt-0 [&>span]:size-5"
          >
            {area.name}
          </AccordionTrigger>
          <AccordionContent className="grid gap-x-16 gap-y-8 pb-12 lg:grid-cols-12">
            <Image
              src={photos[area.photo].src}
              alt=""
              sizes="(min-width: 64rem) 38vw, 90vw"
              className="aspect-[16/10] w-full object-cover notch [--notch:clamp(3rem,6vw,5.5rem)] lg:col-span-5 lg:aspect-[4/3]"
            />
            <div className="lg:col-span-7">
              <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
                {area.summary}
              </p>
              <ul className="mt-6 border-t">
                {area.links.map((link) => (
                  <li key={link.href} className="border-b">
                    <Link
                      href={link.href}
                      className="group flex items-center justify-between gap-6 py-4 focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      <span>
                        <span className="block font-bold group-hover:text-link">
                          {link.label}
                        </span>
                        <span className="block text-muted-foreground">
                          {link.summary}
                        </span>
                      </span>
                      <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
