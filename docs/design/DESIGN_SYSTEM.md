# Design system foundation

Source of truth: `src/app/globals.css`. Colours are provisional until the client
confirms them.

## Colour

| Token       | Value     | Read from client PDF | Use                                        |
| ----------- | --------- | -------------------- | ------------------------------------------ |
| Deep Ocean  | `#043546` | `#003647`            | Text, primary buttons, dark surfaces       |
| Teal        | `#0085A5` | `#0086A8`            | Large accents, focus rings                 |
| Teal strong | `#006d88` | Derived              | Links and teal text                        |
| Emerald     | `#1AB284` | `#21B684`            | Selective highlights, with Deep Ocean text |
| White       | `#F6F8F7` | n/a                  | Page background                            |
| Mist        | `#E3EAE8` | n/a                  | Alternate sections, `bg-surface-mist`      |
| Deep        | `#02222E` | n/a                  | Footer, `bg-surface-deep`                  |
| Deep teal   | `#004f63` | Derived              | Leadership, diagrams, `bg-surface-teal`    |
| Slate       | `#52646B` | n/a                  | Secondary text                             |

The PDF column is an on-screen conversion of the print artwork (CMYK 90/35/25/0
and 75/0/65/0). It varies by colour profile, so the client should confirm final
digital values. The logo files keep the converted artwork colours.

### Contrast (WCAG AA needs 4.5:1 for text, 3:1 for large text and controls)

| Pair                  | Ratio   | Body text |
| --------------------- | ------- | --------- |
| Deep Ocean on White   | 12.28:1 | Pass      |
| Slate on White        | 5.80:1  | Pass      |
| Teal strong on White  | 5.56:1  | Pass      |
| Teal strong on Mist   | 4.85:1  | Pass      |
| Slate on Mist         | 5.07:1  | Pass      |
| Deep Ocean on Emerald | 4.83:1  | Pass      |
| Teal on White         | 4.02:1  | **Fail**  |
| Teal on Deep Ocean    | 3.06:1  | **Fail**  |
| Pure white on Emerald | 2.71:1  | **Fail**  |

Use semantic classes: `bg-background`, `text-foreground`,
`text-muted-foreground`, `text-link`, `bg-highlight`, `bg-surface-ink`.

On a dark section add `surface-dark` beside the background class. It changes what the
semantic classes mean (text, muted text, links, borders), so components need no dark
variant. Muted text and links on it pass 4.5:1, including on diagram boxes.

There is one light theme. `chart` and `sidebar` tokens from shadcn were removed;
add them back if a component needs them.

## Type

`text-title`, `text-heading`, `text-subheading`, `text-body`,
`text-caption`. The first three scale with the viewport and set their own weight, line height and
tracking.

Every page heading (`h1`), the homepage included, uses `text-title`: 34 to 64 px. Every
section heading (`h2`) uses `text-heading`: 28 to 40 px. Do not enlarge one page.

## Layout, shape and depth

| Purpose       | Tokens                                                         |
| ------------- | -------------------------------------------------------------- |
| Widths        | `max-w-page` 90rem, `max-w-content` 72rem, `max-w-prose` 42rem |
| Side padding  | `px-gutter`                                                    |
| Section space | `py-section`, 3.5rem to 6.5rem                                 |
| Radius        | `rounded-sm` 2px, `-md` 4px, `-lg` 6px, `-xl` 8px              |
| Shadow        | `shadow-raised`, `shadow-overlay`                              |

`notch` cuts the lower-left corner of a photograph. Set `--notch` to change its size.

Everything else uses Tailwind's 0.25rem spacing scale.
