import Image from "next/image";

import { leadership } from "@/content/leadership";
import { cn } from "@/lib/utils";

/**
 * The supplied photograph, or a plain silhouette until there is one. Never put a
 * stock or generated face here: it would be taken for the person named beside it.
 */
export function Portrait({ className }: { className?: string }) {
  const frame = cn("aspect-[4/5] w-full max-w-60 notch lg:max-w-sm", className);
  if (leadership.portrait) {
    return (
      <Image
        src={leadership.portrait}
        alt={leadership.name}
        sizes="24rem"
        className={cn(frame, "object-cover")}
      />
    );
  }
  return (
    <div
      data-portrait-placeholder
      className={cn(frame, "relative overflow-hidden bg-foreground/10")}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 400 500"
        className="absolute inset-0 size-full fill-foreground/20"
      >
        <circle cx="200" cy="200" r="74" />
        <path d="M44 500c0-112 64-188 156-188s156 76 156 188z" />
      </svg>
      <p className="absolute top-5 right-5 text-caption text-muted-foreground">
        Photograph to follow
      </p>
    </div>
  );
}
