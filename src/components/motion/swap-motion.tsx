"use client";

import { useRef, type ReactNode } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/motion/gsap";

/**
 * Keeps a sticky photograph in step with the text beside it. As each
 * [data-step] reaches the middle of the screen, its [data-frame] opens over the
 * previous one. The panel is held by CSS, so scrolling is never captured.
 */
export function SwapMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(
        {
          wide: "(min-width: 64rem)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          if (!context.conditions!.wide) return;
          const reduce = context.conditions!.reduce;
          const frames = gsap.utils.toArray<HTMLElement>("[data-frame]");
          const steps = gsap.utils.toArray<HTMLElement>("[data-step]");
          let layer = 1;
          let current = 0;

          const show = (index: number, forward: boolean) => {
            if (index === current) return;
            current = index;
            const frame = frames[index];
            gsap.killTweensOf(frame);
            gsap.set(frame, { zIndex: ++layer, visibility: "visible" });
            if (reduce) return;
            gsap.fromTo(
              frame,
              {
                clipPath: forward
                  ? "polygon(0% 100%, 0% 100%, 0% 100%)"
                  : "polygon(100% 0%, 100% 0%, 100% 0%)",
              },
              {
                clipPath: forward
                  ? "polygon(0% -100%, 200% 100%, 0% 100%)"
                  : "polygon(100% 200%, -100% 0%, 100% 0%)",
                duration: 0.9,
                ease: "expo.out",
              },
            );
          };

          steps.forEach((step, index) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 55%",
              end: "bottom 55%",
              onEnter: () => show(index, true),
              onEnterBack: () => show(index, false),
            });
          });
        },
      );
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
