"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { ExpertisePanel } from "@/components/layout/expertise-panel";
import {
  navItemStyle,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { NavDivision, NavLink, NavPhoto } from "@/config/navigation";

export function DesktopNav({
  expertise,
  photos,
  links,
}: {
  expertise: NavDivision[];
  photos: NavPhoto[];
  links: NavLink[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const [about, ...rest] = links;

  /** Moves the marker under an item, or back to the open or current one. */
  const mark = useCallback((target?: Element | null) => {
    const root = list.current;
    if (!root) return;
    const item =
      target ??
      root.querySelector("[data-popup-open]") ??
      root.querySelector("[data-current]");
    root.toggleAttribute("data-marked", Boolean(item));
    if (!(item instanceof HTMLElement)) return;
    const box = item.getBoundingClientRect();
    const origin = root.getBoundingClientRect().left;
    root.style.setProperty("--mark-x", `${box.left - origin}px`);
    root.style.setProperty("--mark-w", `${box.width}`);
  }, []);

  useEffect(() => {
    mark();
    const observer = new ResizeObserver(() => mark());
    observer.observe(list.current!);
    return () => observer.disconnect();
  }, [mark, pathname, open]);

  const current = (href: string) => pathname.startsWith(href);
  const here = expertise.findIndex(
    (division) =>
      division.href === pathname ||
      division.services.some((service) => service.href === pathname),
  );

  const item = (link: NavLink) => (
    <NavigationMenuItem key={link.href} className="h-full">
      <NavigationMenuLink
        data-nav-item
        data-current={current(link.href) ? "" : undefined}
        aria-current={current(link.href) ? "page" : undefined}
        className={navItemStyle}
        render={<Link href={link.href} />}
      >
        {link.label}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );

  return (
    <NavigationMenu
      aria-label="Main"
      value={open}
      onValueChange={(value) => setOpen(value as string | null)}
      className="h-full"
    >
      <div
        ref={list}
        className="group/nav relative h-full"
        onPointerOver={(event) =>
          mark((event.target as Element).closest("[data-nav-item]"))
        }
        onPointerLeave={() => mark()}
        onFocus={(event) => mark(event.target.closest("[data-nav-item]"))}
        onBlur={() => mark()}
      >
        <NavigationMenuList className="flex h-full list-none">
          {item(about)}
          <NavigationMenuItem value="expertise" className="h-full">
            <NavigationMenuTrigger
              data-nav-item
              data-current={current("/services") ? "" : undefined}
            >
              Expertise
            </NavigationMenuTrigger>
            <NavigationMenuContent className="w-full">
              <ExpertisePanel
                expertise={expertise}
                photos={photos}
                initial={Math.max(here, 0)}
                onNavigate={() => setOpen(null)}
              />
            </NavigationMenuContent>
          </NavigationMenuItem>
          {rest.map(item)}
        </NavigationMenuList>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-px origin-left translate-x-(--mark-x) scale-x-(--mark-w) bg-highlight opacity-0 transition-[translate,scale,opacity] duration-(--duration-base) ease-entrance group-data-marked/nav:opacity-100 motion-reduce:transition-none"
        />
      </div>
    </NavigationMenu>
  );
}
