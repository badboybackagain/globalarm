"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/motion/gsap";

/** Draws the staircase one riser and one tread at a time, tied to scrolling. */
export function StairMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        () => {
          const timeline = gsap.timeline({
            defaults: { ease: "none", duration: 1 },
            scrollTrigger: {
              trigger: scope.current,
              start: "top 78%",
              end: "bottom 72%",
              scrub: 0.5,
            },
          });
          gsap.utils.toArray<HTMLElement>("[data-stair]").forEach((stair) => {
            const riser = stair.querySelector("[data-riser]");
            if (riser) timeline.from(riser, { scaleY: 0, duration: 0.5 });
            timeline.from(stair.querySelector("[data-tread]"), { scaleX: 0 });
          });
        },
      );
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
