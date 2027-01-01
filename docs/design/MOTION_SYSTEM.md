# Motion system

Rules are in `ANIMATION.md`.

## One idea

Everything opens the way the logo's arrow points: from lower left to upper right.

| What                     | Where                        | How                                                    | Small screens |
| ------------------------ | ---------------------------- | ------------------------------------------------------ | ------------- |
| Hero arrow               | `globals.css`, `data-layer`  | CSS at first paint: emerald, teal, then photo          | Same          |
| Hero drift               | `motion/hero-motion.tsx`     | Photo moves 7% as the hero leaves                      | Off           |
| Photograph reveal        | `motion/page-motion.tsx`     | `data-motion="rise"`, once, only if below the screen   | Same          |
| Photograph drift         | `motion/page-motion.tsx`     | `data-motion="drift"`, scrubbed, 5% each way           | Off           |
| Diagram lines and bars   | `motion/page-motion.tsx`     | `data-motion="draw"`, once, only if below the screen   | `draw-down`   |
| Why GlobalARM statement  | `motion/page-motion.tsx`     | `data-motion="ink"`, words darken; readable throughout | Same          |
| Expertise panels         | `sections/expertise-panels`  | Panels widen on hover, focus or click; CSS             | Accordion     |
| Route between cities     | `motion/route-map.tsx`       | Line drawn as you scroll                               | Same          |
| Approach staircase       | `motion/stair-motion.tsx`    | Risers and treads drawn as you scroll                  | Plain list    |
| Inner page header photo  | `globals.css`, `data-wipe`   | CSS, at first paint                                    | Same          |
| Header                   | `layout/header-frame.tsx`    | Tightens, steps aside reading down, returns reading up | Same          |
| Navigation marker        | `layout/desktop-nav.tsx`     | One line glides to the link under the pointer or focus | No marker     |
| Expertise panel          | `layout/expertise-panel.tsx` | Opens downward; photo wipes in the arrow's direction   | Accordion     |
| Menus, accordions, links | Component classes            | CSS transitions, 160 to 280 ms                         | Same          |

Nothing is pinned and scrolling is always native. Lenis stays unmounted because the
design does not need it. Headings never move.

## Tokens

| Token                  | Value                           | Use                 |
| ---------------------- | ------------------------------- | ------------------- |
| `--duration-fast`      | 160ms                           | Hover, press, focus |
| `--duration-base`      | 280ms                           | Menus, accordions   |
| `--duration-menu`      | 420ms                           | Expertise panel     |
| `--duration-slow`      | 600ms                           | Expertise panels    |
| `--duration-cinematic` | 1200ms                          | Reserved            |
| `--ease-standard`      | `cubic-bezier(0.2, 0, 0, 1)`    | Movement on screen  |
| `--ease-entrance`      | `cubic-bezier(0.16, 1, 0.3, 1)` | Entering            |
| `--ease-exit`          | `cubic-bezier(0.4, 0, 1, 1)`    | Leaving             |

GSAP reveals use `expo.out`, which matches `--ease-entrance`.
