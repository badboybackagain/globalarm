"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
} from "react";

const REDUCED = "(prefers-reduced-motion: reduce)";

const onReducedChange = (notify: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};
const onVisibilityChange = (notify: () => void) => {
  document.addEventListener("visibilitychange", notify);
  return () => document.removeEventListener("visibilitychange", notify);
};

/**
 * Calls `next` every `delay` ms while nobody is using the element. It waits while
 * the pointer or keyboard focus is inside, after a touch until the visitor touches
 * elsewhere, while the element is off screen, and while the browser tab is hidden.
 * Each wait ends with a full new interval, and so does a change of `step`.
 *
 * Spread `bind` on the element. `playing` is the visitor's own choice. It starts off
 * for people who prefer reduced motion.
 */
export function useRotation({
  step,
  next,
  delay,
}: {
  step: unknown;
  next: () => void;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touched, setTouched] = useState(false);
  const [inView, setInView] = useState(false);
  const reduced = useSyncExternalStore(
    onReducedChange,
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
  const tabHidden = useSyncExternalStore(
    onVisibilityChange,
    () => document.hidden,
    () => false,
  );

  const playing = choice ?? !reduced;
  const running =
    playing && inView && !hovered && !focused && !touched && !tabHidden;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(next, delay);
    return () => clearTimeout(timer);
  }, [running, step, next, delay]);

  useEffect(() => {
    const element = ref.current!;
    const observer = new IntersectionObserver(
      // A fast scroll can report several changes at once. The last is current.
      (entries) => setInView(entries[entries.length - 1].isIntersecting),
      { rootMargin: "-15% 0px" },
    );
    observer.observe(element);
    const release = (event: globalThis.PointerEvent) => {
      if (!element.contains(event.target as Node)) setTouched(false);
    };
    document.addEventListener("pointerdown", release);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", release);
      // Next.js keeps this page alive behind the next one, where no leave event fires.
      setHovered(false);
      setFocused(false);
      setTouched(false);
    };
  }, []);

  return {
    playing,
    toggle: () => {
      setChoice(!playing);
      setTouched(false);
    },
    bind: {
      ref,
      "data-running": running ? "" : undefined,
      onPointerEnter: (event: PointerEvent) =>
        event.pointerType !== "touch" && setHovered(true),
      onPointerLeave: (event: PointerEvent) =>
        event.pointerType !== "touch" && setHovered(false),
      onPointerDown: (event: PointerEvent) =>
        event.pointerType === "touch" && setTouched(true),
      // A mouse click also moves focus. Only visible, keyboard focus counts.
      onFocus: (event: FocusEvent) =>
        setFocused(event.target.matches(":focus-visible")),
      onBlur: (event: FocusEvent) =>
        !event.currentTarget.contains(event.relatedTarget) && setFocused(false),
    },
  };
}
