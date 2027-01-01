# Animation rules

Motion must explain, guide or give feedback. If removing it loses nothing,
remove it. What exists is listed in `docs/design/MOTION_SYSTEM.md`: reuse it before
adding more.

## Engines

- **GSAP** is the motion engine. Import from `@/lib/motion/gsap`.
- **CSS transitions** are fine for simple hover, focus and press states.
- **Lenis** is optional. `SmoothScrollProvider` is ready but not mounted.
- Motion, Three.js and Vanta need an approved design that requires them.
- One engine per element property. Never let CSS transitions, `tw-animate-css`
  and GSAP control the same property.

## Lifecycle

- Use `useGSAP` with a `scope` ref. It reverts tweens, ScrollTriggers and
  SplitText on unmount.
- Wrap animations created in event handlers in `contextSafe`.
- Remove by hand anything GSAP does not own: listeners, observers, ticker
  callbacks, Lenis.
- Next.js keeps recent routes hidden instead of unmounting them. Effects clean up
  when a route hides and run again when it returns, so setup must be repeatable.
- Create ScrollTriggers in page order. Call `ScrollTrigger.refresh()` after late
  layout changes.

## Reduced motion and responsive motion

- Put all motion in `gsap.matchMedia()`, with a
  `(prefers-reduced-motion: no-preference)` condition.
- With reduced motion, content appears in its final state. Nothing is hidden.
- Pinning, parallax and scroll-scrubbing are for large screens unless they have
  been tested on a phone.
- Content must be readable if JavaScript fails.

## Performance

- Animate `transform` and `opacity`. `clip-path` is allowed for photographs and
  diagram lines only. Avoid width, height, top, left and filters.
- Headings never animate, and no text waits for a script to become visible.
- Read layout first, then write. Never alternate the two in a loop.
- Set `will-change` just before a heavy animation and clear it afterwards.
- Aim for 60 fps on a mid-range Android phone, and no layout shift.
- Split text only after fonts load, and keep it accessible to screen readers.

## Avoid

The same fade-up on every section, looping decoration, slow entrances that block
reading, scroll-jacking, and counters for unverified numbers.
