"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The bar itself. Its top 1rem scrolls away by CSS alone, which tightens it. This
 * adds the shadow line, and moves the bar aside while someone reads down the page.
 */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let last = window.scrollY;

    const update = () => {
      const y = window.scrollY;
      element.toggleAttribute("data-scrolled", y > 8);
      // Small movements are ignored, so the bar does not flicker.
      if (Math.abs(y - last) < 10) return;
      const menuOpen = element.querySelector("[data-popup-open]");
      element.toggleAttribute(
        "data-away",
        y > last && y > 480 && !menuOpen && !reduce.matches,
      );
      last = y;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      ref={header}
      data-site-header
      className="sticky -top-4 z-40 h-22 border-b border-transparent bg-background pt-4 transition-[translate,border-color] duration-(--duration-base) ease-standard focus-within:translate-y-0 data-away:not-focus-within:-translate-y-full data-scrolled:border-border"
    >
      {children}
    </header>
  );
}
