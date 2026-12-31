"use client";

import { Accordion as Primitive } from "@base-ui/react/accordion";

import { cn } from "@/lib/utils";

// shadcn/ui accordion (Base UI), restyled with GlobalARM tokens.

const Accordion = Primitive.Root;

function AccordionItem({ className, ...props }: Primitive.Item.Props) {
  return <Primitive.Item className={cn("border-b", className)} {...props} />;
}

function AccordionTrigger({
  className,
  children,
  heading: Heading = "h3",
  ...props
}: Primitive.Trigger.Props & { heading?: "h2" | "h3" }) {
  return (
    <Primitive.Header render={<Heading />}>
      <Primitive.Trigger
        className={cn(
          "group flex w-full items-start justify-between gap-6 py-5 text-left font-medium transition-colors duration-(--duration-fast) hover:text-link focus-visible:outline-2 focus-visible:outline-ring",
          className,
        )}
        {...props}
      >
        {children}
        <span
          aria-hidden="true"
          className="relative mt-[0.55em] size-3.5 shrink-0 before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-px after:bg-current after:transition-transform after:duration-(--duration-base) after:ease-standard group-data-panel-open:after:scale-y-0"
        />
      </Primitive.Trigger>
    </Primitive.Header>
  );
}

function AccordionContent({
  className,
  children,
  ...props
}: Primitive.Panel.Props) {
  return (
    <Primitive.Panel
      className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-(--duration-base) ease-standard data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none"
      {...props}
    >
      <div className={cn("pb-6", className)}>{children}</div>
    </Primitive.Panel>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
