"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  navItemStyle,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import type { NavDivision, NavLink } from "@/config/navigation";
import { cn } from "@/lib/utils";

export function DesktopNav({
  expertise,
  links,
}: {
  expertise: NavDivision[];
  links: NavLink[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const close = () => setOpen(null);
  const [about, ...rest] = links;

  const item = (link: NavLink) => (
    <NavigationMenuItem key={link.href}>
      <NavigationMenuLink
        className={navItemStyle}
        aria-current={pathname.startsWith(link.href) ? "page" : undefined}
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
    >
      <NavigationMenuList>
        {item(about)}
        <NavigationMenuItem value="expertise">
          <NavigationMenuTrigger
            className={cn(pathname.startsWith("/services") && "text-link")}
          >
            Expertise
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-[min(74rem,calc(100vw-3rem))]">
            <div className="grid grid-cols-3 gap-x-10 gap-y-9 p-10">
              {expertise.map((division) => (
                <div key={division.href}>
                  <NavigationMenuLink
                    onClick={close}
                    className="block text-lg leading-snug font-bold tracking-tight hover:text-link focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                    render={<Link href={division.href} />}
                  >
                    {division.label}
                  </NavigationMenuLink>
                  {division.services.length ? (
                    <ul className="mt-2">
                      {division.services.map((service) => (
                        <li key={service.href}>
                          <NavigationMenuLink
                            onClick={close}
                            className="block py-1 text-base text-muted-foreground hover:text-link focus-visible:outline-2 focus-visible:outline-ring"
                            render={<Link href={service.href} />}
                          >
                            {service.label}
                          </NavigationMenuLink>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-base text-muted-foreground">
                      {division.summary}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between bg-surface-mist px-10 py-5">
              <p>Not sure where your question belongs?</p>
              <NavigationMenuLink
                onClick={close}
                className="font-bold text-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                render={<Link href="/services" />}
              >
                See all expertise
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        {rest.map(item)}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
