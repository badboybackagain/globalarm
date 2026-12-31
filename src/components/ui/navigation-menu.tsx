"use client";

import { NavigationMenu as Primitive } from "@base-ui/react/navigation-menu";
import type { ComponentPropsWithRef } from "react";

import { cn } from "@/lib/utils";

// shadcn/ui navigation-menu (Base UI), reduced to what the header uses and
// restyled with GlobalARM tokens.

function NavigationMenu({
  className,
  children,
  ...props
}: Primitive.Root.Props) {
  return (
    <Primitive.Root className={cn("relative", className)} {...props}>
      {children}
      <Primitive.Portal>
        <Primitive.Positioner
          side="bottom"
          align="center"
          sideOffset={18}
          collisionPadding={24}
          className="z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) before:absolute before:inset-x-0 before:-top-5 before:h-5"
        >
          <Primitive.Popup className="relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) bg-popover text-popover-foreground shadow-overlay transition-[opacity,transform] duration-(--duration-base) ease-entrance data-ending-style:-translate-y-1 data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-starting-style:-translate-y-2 data-starting-style:opacity-0 motion-reduce:data-ending-style:translate-y-0 motion-reduce:data-starting-style:translate-y-0">
            <Primitive.Viewport className="relative size-full overflow-hidden" />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

function NavigationMenuList({
  className,
  ...props
}: ComponentPropsWithRef<typeof Primitive.List>) {
  return (
    <Primitive.List
      className={cn("flex list-none items-center", className)}
      {...props}
    />
  );
}

const NavigationMenuItem = Primitive.Item;

const navItemStyle =
  "relative inline-flex h-11 items-center gap-1.5 px-4 text-base font-medium text-foreground outline-offset-0 transition-colors duration-(--duration-fast) hover:text-link focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:text-link";

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      className={cn(navItemStyle, "group data-popup-open:text-link", className)}
      {...props}
    >
      {children}
      <svg
        viewBox="0 0 10 6"
        aria-hidden="true"
        className="w-2.5 fill-none stroke-current stroke-[1.5] transition-transform duration-(--duration-fast) group-data-popup-open:rotate-180"
      >
        <path d="M1 1l4 4 4-4" />
      </svg>
    </Primitive.Trigger>
  );
}

function NavigationMenuContent({
  className,
  ...props
}: Primitive.Content.Props) {
  return (
    <Primitive.Content
      className={cn(
        "transition-opacity duration-(--duration-fast) data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

const NavigationMenuLink = Primitive.Link;

export {
  navItemStyle,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
};
