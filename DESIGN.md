# Design direction

The site should feel like bespoke work from an international design studio:
institutionally credible, precise, editorial and quietly luxurious. Corporate,
not startup. References: contemporary financial advisory firms, Swiss editorial
design, architectural photography.

Token values are in `docs/design/DESIGN_SYSTEM.md`.

## Brand

- The supplied logo is final. Never redraw, recolour, distort or re-letter it.
- `public/brand` holds vector files taken from the client's own artwork: the
  logo for light backgrounds, the reversed logo for dark ones, and the mark.
- The palette is provisional until the client approves digital values.

## Typography

**Satoshi is the only typeface**, everywhere: headings, body, forms, figures and
any future admin screens. The logo keeps its own lettering.

| Use               | Weight  |
| ----------------- | ------- |
| Display headings  | 600–800 |
| Section headings  | 600–700 |
| Subheadings       | 500–600 |
| Body and captions | 400–500 |
| Navigation        | 500–600 |
| Buttons           | 600–700 |

Hierarchy comes from size, weight and space. Use `tabular-nums` where figures
are compared.

## Layout

- Build on a clear grid with deliberate asymmetry and generous space.
- Each section has one job and one focal point. Vary the rhythm between sections.
- Keep reading text to `max-w-prose`.
- Design at 360, 768, 1024, 1440 and 1920 px. Mobile gets its own composition,
  not a stacked desktop. Touch targets are at least 44 px.

## Components

Registry components are raw material. Before one ships:

1. Replace its fonts, colours, radii and shadows with our tokens.
2. Remove demo copy, stock images, fake figures and sample logos.
3. Replace `motion` animations with GSAP or CSS. Most ShadcnSpace blocks use it.
4. Check keyboard, focus and reduced-motion behaviour.
5. Record it in `docs/design/COMPONENT_INVENTORY.md`.

Never install full-page templates.

## Use and avoid

| Use                             | Avoid                                      |
| ------------------------------- | ------------------------------------------ |
| Strong type as the main visual  | Generic SaaS layouts, repeated bento grids |
| Licensed, authentic photography | AI illustrations, stock handshakes         |
| Flat colour and fine rules      | Glassmorphism, needless gradients, glows   |
| Labels that carry information   | Decorative labels above every heading      |
| Verified facts                  | Invented metrics, logos or testimonials    |

## Signature idea

One brand moment may grow from the rising arrow in the logo. It is a concept for
a later phase and is not built.
