"use client";

import { useRef, type ReactNode } from "react";

import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";

/**
 * Scroll motion for a whole page, so its sections can stay server components.
 *
 *   data-motion="rise"   photograph wiped open from its lower-left corner
 *   data-motion="drift"  photograph moves slowly inside its frame, wide screens only
 *   data-motion="lines"  heading set line by line, on wide screens only
 *
 * Nothing already on screen is hidden, so there is no flash and no content
 * depends on JavaScript.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 64rem)",
        },
        (context) => {
          const { motion, wide } = context.conditions!;
          if (!motion) return;
          const find = (name: string) =>
            gsap.utils.toArray<HTMLElement>(`[data-motion~="${name}"]`);
          const below = (element: HTMLElement) =>
            element.getBoundingClientRect().top > window.innerHeight * 0.92;
          // Read every position before changing anything.
          const rising = find("rise").filter(below);
          const headings = wide ? find("lines").filter(below) : [];

          for (const element of rising) {
            gsap.fromTo(
              element,
              { clipPath: "polygon(0% 100%, 0% 100%, 0% 100%)" },
              {
                clipPath: "polygon(0% -100%, 200% 100%, 0% 100%)",
                duration: 1.2,
                ease: "expo.out",
                clearProps: "clipPath",
                scrollTrigger: { trigger: element, start: "top 82%" },
              },
            );
          }

          for (const heading of headings) {
            SplitText.create(heading, {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              autoSplit: true,
              onSplit: (split) =>
                gsap.from(split.lines, {
                  yPercent: 105,
                  duration: 0.9,
                  ease: "expo.out",
                  stagger: { each: 0.09, ease: "power1.out" },
                  scrollTrigger: { trigger: heading, start: "top 86%" },
                }),
            });
          }

          if (wide) {
            for (const element of find("drift")) {
              gsap.fromTo(
                element,
                { yPercent: -5 },
                {
                  yPercent: 5,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element.parentElement,
                    scrub: true,
                  },
                },
              );
            }
          }
        },
      );
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
