"use client";

import { useRef, type ReactNode } from "react";

import { gsap, useGSAP } from "@/lib/motion/gsap";

/**
 * Depth while the hero scrolls away, on wide screens. The entrance itself is CSS
 * (`data-layer` in globals.css), so nothing on screen waits for this script.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to("[data-parallax]", {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: scope.current,
              start: "top top",
              scrub: true,
            },
          });
        },
      );
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
