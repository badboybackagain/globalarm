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

- Surfaces change from section to section: light, mist, ocean, deep ocean, deep teal,
  then an emerald close. Never more than two plain sections in a row.
- Sections are tight. If a screen holds only a heading and a sentence, it needs more
  content or less space.
- A page heading says what the page is. The creative line sits under it as a tagline.
- Lists with fine rules, not cards.
- Each area of expertise has its own header surface, diagram surface and section order,
  set in `looks` in `src/app/services/[slug]/page.tsx`.
- Every service page has its own diagram and one section unlike the others.
- Photographs mix industry, trade and desk work with architecture, in one ocean tone.
  Do not repeat one on the same page. Sources: `docs/design/ASSET_INVENTORY.md`.

## Diagrams

They explain how work fits together. They are never data: no figures, rates, limits or
forecasts, and a diagram that could be mistaken for a chart says it is illustrative.

## Writing

Plain, specific and calm. Say what a decision involves, not how good we are. No
guarantees, limits, rates or deadlines. Unapproved content carries a `review` note,
which keeps
it out of every build unless someone asks for a private review build.
