"use client";

import { NavigationMenu as Primitive } from "@base-ui/react/navigation-menu";

import { cn } from "@/lib/utils";

// shadcn/ui navigation-menu (Base UI), reduced to one full-width panel that
// hangs from the header and is restyled with GlobalARM tokens.

const headerElement = () => document.querySelector("[data-site-header]");

function NavigationMenu({
  className,
  children,
  ...props
}: Primitive.Root.Props) {
  return (
    <Primitive.Root className={className} {...props}>
      {children}
      <Primitive.Portal>
        <Primitive.Backdrop className="fixed inset-0 z-30 bg-surface-deep/45 transition-opacity duration-(--duration-base) ease-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Primitive.Positioner
          anchor={headerElement}
          positionMethod="fixed"
          side="bottom"
          align="start"
          collisionPadding={0}
          collisionAvoidance={{ side: "none", align: "none" }}
          className="z-40 w-(--anchor-width)"
        >
          <Primitive.Popup className="max-h-(--available-height) w-full overflow-y-auto overscroll-contain bg-surface-ink text-surface-ink-foreground transition-[clip-path,opacity] duration-(--duration-menu) ease-entrance [clip-path:inset(0)] data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-starting-style:[clip-path:inset(0_0_100%_0)] motion-reduce:transition-none">
            <Primitive.Viewport className="w-full" />
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Primitive.Root>
  );
}

const NavigationMenuList = Primitive.List;
const NavigationMenuItem = Primitive.Item;
const NavigationMenuContent = Primitive.Content;
const NavigationMenuLink = Primitive.Link;

const navItemStyle =
  "inline-flex h-full items-center gap-1.5 px-3 font-medium whitespace-nowrap text-foreground transition-colors duration-(--duration-fast) hover:text-link focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ring xl:px-4.5";

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: Primitive.Trigger.Props) {
  return (
    <Primitive.Trigger
      className={cn(navItemStyle, "group", className)}
      {...props}
    >
      {children}
      {/* A plus that closes to a minus, as in the accordions. */}
      <span
        aria-hidden="true"
        className="relative ml-1 size-2.5 before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current after:transition-transform after:duration-(--duration-base) after:ease-standard group-data-popup-open:after:scale-y-0"
      />
    </Primitive.Trigger>
  );
}

export {
  navItemStyle,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
};
