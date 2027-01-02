import Image from "next/image";

import { photo, type PhotoKey } from "@/content/photos";
import { cn } from "@/lib/utils";

/** A photograph in a fixed frame, so it never shifts the layout. */
export function Photo({
  name,
  sizes,
  className,
  imageClassName,
  decorative = false,
  lead = false,
  motion = "rise",
  fill = false,
}: {
  name: PhotoKey;
  sizes: string;
  className?: string;
  imageClassName?: string;
  /** The text beside it already says what matters. */
  decorative?: boolean;
  /** Above the fold: load first, and open at first paint. */
  lead?: boolean;
  motion?: "rise" | "none";
  /** Stretch to the height of its column. */
  fill?: boolean;
}) {
  const { src, alt, focus } = photo(name);
  return (
    <div
      className={lead || fill ? "h-full" : undefined}
      data-motion={!lead && motion === "rise" ? "rise" : undefined}
      data-wipe={lead ? "" : undefined}
    >
      <div className={cn("relative overflow-hidden notch", className)}>
        <div data-motion="drift" className="absolute inset-x-0 -inset-y-[6%]">
          <Image
            src={src}
            alt={decorative ? "" : alt}
            fill
            sizes={sizes}
            preload={lead}
            quality={lead ? 55 : 75}
            fetchPriority={lead ? "high" : undefined}
            className={cn("object-cover", imageClassName)}
            style={{ objectPosition: focus }}
          />
        </div>
      </div>
    </div>
  );
}
