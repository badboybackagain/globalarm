# Motion system foundation

Rules are in `ANIMATION.md`. These are the shared values and entry points.

| Token                  | Value                           | Use                    |
| ---------------------- | ------------------------------- | ---------------------- |
| `--duration-fast`      | 160ms                           | Hover, press, focus    |
| `--duration-base`      | 280ms                           | Menus, dialogs         |
| `--duration-slow`      | 600ms                           | Reveals                |
| `--duration-cinematic` | 1200ms                          | One signature sequence |
| `--ease-standard`      | `cubic-bezier(0.2, 0, 0, 1)`    | Movement on screen     |
| `--ease-entrance`      | `cubic-bezier(0.16, 1, 0.3, 1)` | Entering               |
| `--ease-exit`          | `cubic-bezier(0.4, 0, 1, 1)`    | Leaving                |

In Tailwind: `duration-(--duration-fast) ease-standard`. GSAP takes seconds and
its own easing names, so map these when the first sequence is designed.

- `src/lib/motion/gsap.ts` registers `useGSAP`, ScrollTrigger and SplitText.
  Register MotionPathPlugin there when a design needs it.
- `src/providers/smooth-scroll-provider.tsx` runs Lenis on GSAP's ticker, and
  leaves native scrolling in place for reduced motion. It is not mounted.
