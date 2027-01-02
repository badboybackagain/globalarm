"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Arrow } from "@/components/ui/arrow";
import { photo, type PhotoKey } from "@/content/photos";
import { cn } from "@/lib/utils";

export type PanelArea = {
  slug: string;
  name: string;
  summary: string;
  photo: PhotoKey;
  href: string;
  services: { href: string; label: string }[];
};

const focus =
  "focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-highlight";

/**
 * Every area of advice in one screen. Wide screens show upright panels that
 * open sideways; smaller ones show the same list opening downwards.
 */
export function ExpertisePanels({ areas }: { areas: PanelArea[] }) {
  const [active, setActive] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const wide = () => window.matchMedia("(min-width: 80rem)").matches;

  return (
    <ul data-panels className="grid gap-1 xl:flex xl:h-[35rem]">
      {areas.map((area, index) => {
        const open = index === active;
        const body = `panel-${area.slug}`;
        return (
          <li
            key={area.slug}
            data-open={open ? "" : undefined}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse" || !wide()) return;
              // Crossing a panel on the way elsewhere does not open it.
              timer.current = setTimeout(() => setActive(index), 130);
            }}
            onPointerLeave={() => clearTimeout(timer.current)}
            className="group/panel relative overflow-hidden bg-surface-ink surface-dark motion-reduce:transition-none xl:min-w-0 xl:flex-[1_1_0] xl:transition-[flex-grow] xl:duration-(--duration-slow) xl:ease-entrance xl:data-open:flex-[4.4_1_0]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 right-0 w-full opacity-35 transition-opacity duration-(--duration-slow) group-data-open/panel:opacity-60 xl:w-[46rem] xl:opacity-80 xl:group-data-open/panel:opacity-100"
            >
              <Image
                src={photo(area.photo).src}
                alt=""
                fill
                sizes="(min-width: 80rem) 46rem, 92vw"
                className="object-cover"
                style={{ objectPosition: photo(area.photo).focus }}
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-surface-ink via-surface-ink/80 to-surface-ink/35 xl:from-15% xl:via-surface-ink/70 xl:via-45% xl:to-surface-ink/10 xl:group-data-open/panel:bg-linear-to-r xl:group-data-open/panel:from-35% xl:group-data-open/panel:via-surface-ink/85 xl:group-data-open/panel:via-60% xl:group-data-open/panel:to-transparent"
            />
            <h3 className="relative">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={body}
                onClick={() => setActive(open && !wide() ? -1 : index)}
                className={cn(
                  "flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-[clamp(1.25rem,1.1rem+0.7vw,1.5rem)] leading-tight font-medium tracking-[-0.02em] sm:px-7 xl:h-[35rem] xl:items-end xl:px-4 xl:pb-7 xl:text-lg xl:group-data-open/panel:h-auto xl:group-data-open/panel:w-[32rem] xl:group-data-open/panel:px-9 xl:group-data-open/panel:pt-9 xl:group-data-open/panel:pb-0 xl:group-data-open/panel:text-[2.125rem] xl:group-data-open/panel:tracking-[-0.03em]",
                  focus,
                )}
              >
                {area.name}
                <span
                  aria-hidden="true"
                  className="relative size-4 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-0.5 before:-translate-y-1/2 before:bg-highlight after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 after:-translate-x-1/2 after:bg-highlight after:transition-transform after:duration-(--duration-base) group-data-open/panel:after:scale-y-0 xl:hidden"
                />
              </button>
            </h3>
            <div
              id={body}
              data-panel-body
              className="invisible relative grid grid-rows-[0fr] transition-[grid-template-rows,visibility] duration-(--duration-base) ease-standard group-data-open/panel:visible group-data-open/panel:grid-rows-[1fr] motion-reduce:transition-none xl:absolute xl:bottom-0 xl:left-0 xl:w-[30rem] xl:opacity-0 xl:transition-opacity xl:group-data-open/panel:opacity-100 xl:group-data-open/panel:delay-150"
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-6 sm:px-7 xl:px-9 xl:pb-9">
                  <p className="max-w-md text-lg leading-relaxed">
                    {area.summary}
                  </p>
                  <ul className="mt-4 border-t">
                    {[
                      ...area.services,
                      { href: area.href, label: "See the whole area" },
                    ].map((link) => (
                      <li key={link.href} className="border-b">
                        <Link
                          href={link.href}
                          className={cn(
                            "group/link flex min-h-11 items-center justify-between gap-4 font-bold transition-colors duration-(--duration-fast) hover:text-link",
                            focus,
                          )}
                        >
                          {link.label}
                          <Arrow className="text-link transition-transform duration-(--duration-base) ease-standard group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
