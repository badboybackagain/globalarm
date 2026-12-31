"use client";

import { useRef, type ReactNode } from "react";

import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";

const CLOSED = "polygon(0% 100%, 0% 100%, 0% 100%)";
const OPEN = "polygon(0% -100%, 200% 100%, 0% 100%)";

let played = false;

/**
 * The one long sequence on the site. Emerald, teal and then the photograph rise
 * through the arrow from lower left to upper right, as the headline sets. Small
 * screens get a CSS version, so the text never waits for a script.
 */
export function HeroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current!;
      const media = gsap.matchMedia();
      media.add(
        "(min-width: 64rem) and (prefers-reduced-motion: no-preference)",
        () => {
          const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
          const support = gsap.utils.toArray<HTMLElement>("[data-support]");

          // Returning to the page shows it finished.
          if (!played && window.scrollY < 80) {
            const split = SplitText.create("h1", {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
            });
            const timeline = gsap.timeline({
              onComplete: () => {
                played = true;
                split.revert();
              },
            });
            timeline
              .fromTo(
                layers,
                { clipPath: CLOSED },
                {
                  clipPath: OPEN,
                  duration: 1.5,
                  ease: "expo.inOut",
                  stagger: 0.13,
                  clearProps: "clipPath",
                },
                0,
              )
              .fromTo(
                "[data-photo]",
                { scale: 1.18 },
                { scale: 1, duration: 2, ease: "expo.out" },
                0.35,
              )
              .from(
                split.lines,
                { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.1 },
                0.15,
              )
              .from(
                support,
                {
                  y: 18,
                  autoAlpha: 0,
                  duration: 0.7,
                  ease: "power3.out",
                  stagger: 0.08,
                },
                0.65,
              );
          }
          root.setAttribute("data-intro-done", "");

          gsap.to("[data-parallax]", {
            yPercent: 7,
            ease: "none",
            scrollTrigger: { trigger: root, start: "top top", scrub: true },
          });
        },
      );
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
