"use client";

import { Dialog as Primitive } from "@base-ui/react/dialog";

import { cn } from "@/lib/utils";

// shadcn/ui dialog (Base UI), used as the full-screen mobile menu.
export const Dialog = Primitive.Root;
export const DialogTrigger = Primitive.Trigger;
export const DialogClose = Primitive.Close;
export const DialogTitle = Primitive.Title;

export function DialogContent({ className, ...props }: Primitive.Popup.Props) {
  return (
    <Primitive.Portal>
      <Primitive.Popup
        className={cn(
          "fixed inset-0 z-50 overflow-y-auto overscroll-contain bg-background transition-[opacity,translate,scale] duration-(--duration-base) ease-entrance data-ending-style:opacity-0 data-ending-style:duration-(--duration-fast) data-starting-style:-translate-y-3 data-starting-style:opacity-0 motion-reduce:data-starting-style:translate-y-0",
          className,
        )}
        {...props}
      />
    </Primitive.Portal>
  );
}
