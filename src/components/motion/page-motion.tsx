"use client";

import { useRef, type ReactNode } from "react";

import { gsap, SplitText, useGSAP } from "@/lib/motion/gsap";

const DRAW = {
  draw: ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  "draw-down": ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"],
  rise: [
    "polygon(0% 100%, 0% 100%, 0% 100%)",
    "polygon(0% -100%, 200% 100%, 0% 100%)",
  ],
} as const;

/**
 * Scroll motion for a whole page, so its sections can stay server components.
 *
 *   data-motion="rise"   photograph opened from its lower-left corner
 *   data-motion="draw"   diagram line or bar drawn left to right, once
 *   data-motion="drift"  photograph moves slowly in its frame, wide screens only
 *   data-motion="ink"    a statement darkens word by word as it is read
 *
 * Headings never animate. Nothing already on screen is hidden, so there is no
 * flash and no content depends on JavaScript.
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
          const queue = (Object.keys(DRAW) as (keyof typeof DRAW)[]).flatMap(
            (name) =>
              find(name)
                .filter(below)
                .map((element) => ({ element, name })),
          );

          for (const { element, name } of queue) {
            const [clipPath, open] = DRAW[name];
            gsap.fromTo(
              element,
              { clipPath },
              {
                clipPath: open,
                duration: name === "rise" ? 1.1 : 0.9,
                ease: name === "rise" ? "expo.out" : "power2.inOut",
                clearProps: "clipPath",
                scrollTrigger: {
                  trigger: element,
                  start: name === "rise" ? "top 86%" : "top 82%",
                },
              },
            );
          }

          // Starts at a readable tone, so the words can be read at any point.
          for (const element of find("ink").filter(below)) {
            const color = getComputedStyle(element).color;
            SplitText.create(element, {
              type: "words",
              // The words stay real text in order, so they need no label.
              tag: "span",
              aria: "none",
              autoSplit: true,
              onSplit: (split) =>
                gsap.fromTo(
                  split.words,
                  { color: "#5d7880" },
                  {
                    color,
                    ease: "none",
                    stagger: 0.1,
                    scrollTrigger: {
                      trigger: element,
                      start: "top 80%",
                      end: "bottom 50%",
                      scrub: true,
                    },
                  },
                ),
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
