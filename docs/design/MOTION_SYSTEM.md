# Motion system

Rules are in `ANIMATION.md`.

## One idea

Everything opens the way the logo's arrow points: from lower left to upper right.

| What                     | Where                        | How                                                    | Small screens     |
| ------------------------ | ---------------------------- | ------------------------------------------------------ | ----------------- |
| Hero arrow and headline  | `motion/hero-motion.tsx`     | Timeline: emerald, teal, then photo; headline by line  | CSS, arrow only   |
| Photograph reveal        | `motion/page-motion.tsx`     | `data-motion="rise"`, once, only if below the screen   | Same              |
| Photograph drift         | `motion/page-motion.tsx`     | `data-motion="drift"`, scrubbed, 5% each way           | Off               |
| Section headings         | `motion/page-motion.tsx`     | `data-motion="lines"`, SplitText with masks            | Off               |
| Expertise photograph     | `motion/swap-motion.tsx`     | Next photo opens over the last. Held by CSS `sticky`   | One photo per row |
| Route between cities     | `motion/route-map.tsx`       | Line drawn as you scroll                               | Same              |
| Approach staircase       | `motion/stair-motion.tsx`    | Risers and treads drawn as you scroll                  | Plain list        |
| Inner page header photo  | `globals.css`, `data-wipe`   | CSS, at first paint                                    | Same              |
| Header                   | `layout/header-frame.tsx`    | Tightens, steps aside reading down, returns reading up | Same              |
| Navigation marker        | `layout/desktop-nav.tsx`     | One line glides to the link under the pointer or focus | No marker         |
| Expertise panel          | `layout/expertise-panel.tsx` | Opens downward; photo wipes in the arrow's direction   | Accordion         |
| Menus, accordions, links | Component classes            | CSS transitions, 160 to 280 ms                         | Same              |

Nothing is pinned and scrolling is always native. Lenis stays unmounted because the
design does not need it. The hero plays once per visit.

## Tokens

| Token                  | Value                           | Use                 |
| ---------------------- | ------------------------------- | ------------------- |
| `--duration-fast`      | 160ms                           | Hover, press, focus |
| `--duration-base`      | 280ms                           | Menus, accordions   |
| `--duration-menu`      | 420ms                           | Expertise panel     |
| `--duration-slow`      | 600ms                           | Reserved            |
| `--duration-cinematic` | 1200ms                          | Reserved            |
| `--ease-standard`      | `cubic-bezier(0.2, 0, 0, 1)`    | Movement on screen  |
| `--ease-entrance`      | `cubic-bezier(0.16, 1, 0.3, 1)` | Entering            |
| `--ease-exit`          | `cubic-bezier(0.4, 0, 1, 1)`    | Leaving             |

GSAP reveals use `expo.out`, which matches `--ease-entrance`.
