"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react";

import { Arrow } from "@/components/ui/arrow";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import type { NavDivision, NavPhoto } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight";

/**
 * Six areas on the left. The one under the pointer or focus shows its services
 * and photograph. Each area's services follow it in the page order, so Tab
 * moves from an area into its services and then on to the next area.
 */
export function ExpertisePanel({
  expertise,
  photos,
  initial,
  onNavigate,
}: {
  expertise: NavDivision[];
  photos: NavPhoto[];
  initial: number;
  onNavigate: () => void;
}) {
  const [active, setActive] = useState(initial);
  // The area shown before this one stays underneath while the new photo opens.
  const [previous, setPrevious] = useState(initial);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const touched = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const show = (index: number) => {
    clearTimeout(timer.current);
    if (index === active) return;
    setPrevious(active);
    setActive(index);
  };

  // Someone heading right is on the way to a service, not choosing another
  // area, so rows crossed on that path do not take over.
  const aim = (event: PointerEvent, index: number) => {
    if (event.pointerType === "touch") return;
    clearTimeout(timer.current);
    if (index === active) return;
    const sideways = event.movementX > Math.abs(event.movementY);
    timer.current = setTimeout(() => show(index), sideways ? 220 : 40);
  };

  // On touch screens the first tap shows an area and the second opens it.
  const choose = (event: MouseEvent, index: number) => {
    if (touched.current && index !== active) {
      event.preventDefault();
      show(index);
      return;
    }
    onNavigate();
  };

  return (
    <div data-expertise-panel className="mx-auto max-w-page px-gutter">
      <div className="relative grid min-h-[27rem] grid-cols-12 gap-x-10 py-11">
        <ul
          className="col-span-6 flex flex-col justify-between xl:col-span-5"
          onPointerLeave={() => clearTimeout(timer.current)}
        >
          {expertise.map((division, index) => {
            const current = index === active;
            return (
              <li key={division.href}>
                <NavigationMenuLink
                  onPointerDown={(event) => {
                    touched.current = event.pointerType === "touch";
                  }}
                  onPointerMove={(event) => aim(event, index)}
                  onFocus={() => !touched.current && show(index)}
                  onClick={(event) => choose(event, index)}
                  className={cn(
                    "group relative flex min-h-13 items-center text-[clamp(1.25rem,0.6rem+1.15vw,1.75rem)] leading-tight font-medium tracking-[-0.025em] transition-colors duration-(--duration-fast)",
                    focus,
                    current
                      ? "text-surface-ink-foreground"
                      : "text-surface-ink-muted",
                  )}
                  render={<Link href={division.href} />}
                >
                  <Arrow
                    className={cn(
                      "absolute left-0 size-4.5 text-highlight transition-[opacity,translate] duration-(--duration-base) ease-entrance",
                      !current && "-translate-x-1.5 translate-y-1.5 opacity-0",
                    )}
                  />
                  <span
                    className={cn(
                      "transition-transform duration-(--duration-base) ease-entrance",
                      current && "translate-x-8",
                    )}
                  >
                    {division.label}
                  </span>
                </NavigationMenuLink>
                <div
                  onPointerEnter={() => clearTimeout(timer.current)}
                  className={cn(
                    "absolute inset-y-11 left-[calc(50%+1.25rem)] flex w-[calc(50%-1.25rem)] flex-col transition-opacity duration-(--duration-base) ease-standard xl:left-[calc(41.667%+2.5rem)] xl:w-[calc(29%-2rem)]",
                    current ? "opacity-100" : "invisible opacity-0",
                  )}
                >
                  <p className="text-surface-ink-muted">{division.summary}</p>
                  <ul className="mt-5 border-t border-surface-ink-border">
                    {division.services.map((service) => (
                      <li
                        key={service.href}
                        className="border-b border-surface-ink-border"
                      >
                        <NavigationMenuLink
                          onClick={onNavigate}
                          className={cn(
                            "group flex min-h-13 items-center justify-between gap-4 font-bold transition-colors duration-(--duration-fast) hover:text-highlight",
                            focus,
                          )}
                          render={<Link href={service.href} />}
                        >
                          {service.label}
                          <Arrow className="opacity-0 transition-opacity duration-(--duration-fast) group-hover:opacity-100 group-focus-visible:opacity-100" />
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-[min(0px,calc((var(--container-page)-100vw)/2))] -mr-gutter hidden w-[29vw] max-w-[36rem] bg-surface-deep notch [--notch:5rem] xl:block"
        >
          {photos.map((photo, index) => (
            <div
              key={photo.src}
              className={cn(
                "absolute inset-0",
                index === active
                  ? "arrow-open z-20"
                  : index === previous
                    ? "z-10"
                    : "invisible",
              )}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                loading="eager"
                sizes="29vw"
                className="object-cover"
                style={{ objectPosition: photo.focus }}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-30 flex flex-wrap items-center gap-x-10 border-t border-surface-ink-border py-4 text-surface-ink-muted xl:max-w-[68%]">
        <NavigationMenuLink
          onClick={onNavigate}
          className={cn(
            "inline-flex min-h-11 items-center font-bold text-surface-ink-foreground underline-offset-4 hover:underline",
            focus,
          )}
          render={<Link href="/services" />}
        >
          See all expertise
        </NavigationMenuLink>
        <p>
          Not sure where to start? Call{" "}
          <a
            href={siteConfig.phones[0].href}
            className={cn(
              "font-bold whitespace-nowrap text-surface-ink-foreground underline-offset-4 hover:underline",
              focus,
            )}
          >
            {siteConfig.phones[0].label}
          </a>
        </p>
      </div>
    </div>
  );
}
