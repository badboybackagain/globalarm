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
| Large headings    | 500     |
| Subheadings       | 500–700 |
| Body and captions | 400–500 |
| Navigation        | 500     |
| Buttons           | 700     |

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

## Signature

The rising arrow in the logo becomes a window onto architecture. It appears large
once, in the homepage hero, and as a tint in the closing section. Its square corner,
cut from the lower left, is the `notch` crop on every feature photograph. Never use
the arrow as a pattern, and never in place of the logo.

## How the pages are composed

- Light pages, with one ocean section as the turning point and an emerald close.
- Large, calm, medium-weight headlines on the left. Detail sits right of centre.
- Lists with fine rules, not cards.
- Inner pages open in one of three ways (`split`, `ink`, `band`), chosen by area of
  expertise, so each family is recognisable.
- Every service page has one section unlike the others: a comparison, a set of
  lenses or a sequence.
- Photographs show architecture, in one ocean tone. Sources:
  `docs/design/ASSET_INVENTORY.md`.

## Writing

Plain, specific and calm. Say what a decision involves, not how good we are. No
guarantees, limits, rates or deadlines. Unapproved content carries a `review` note,
which keeps it out of production.
