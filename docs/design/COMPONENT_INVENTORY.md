# Component inventory

| Component                                                  | Source                                             | Changes made                                                | Used by                 |
| ---------------------------------------------------------- | -------------------------------------------------- | ----------------------------------------------------------- | ----------------------- |
| `ui/navigation-menu`                                       | shadcn/ui, Base UI (MIT)                           | Reduced to the header's needs, our tokens, no indicator     | Desktop header          |
| `ui/accordion`                                             | shadcn/ui, Base UI (MIT)                           | Our type and rules, plus sign, choice of heading level      | FAQs, `/services`, menu |
| `ui/tabs`                                                  | shadcn/ui, Base UI (MIT)                           | Behaviour only. Styled where used                           | Homepage objectives     |
| `ui/dialog`                                                | shadcn/ui, Base UI (MIT)                           | Full-screen panel, no overlay                               | Mobile menu             |
| `sections/expertise-index`                                 | Pattern from Shadcn Space accordion-05 (free, MIT) | Idea only: image and links open with each row. Code is ours | `/services`             |
| `ui/button-link`, `ui/arrow`, `ui/photo`, `ui/arrow-shape` | Ours                                               |                                                             | Everywhere              |

Shadcn Space page blocks (navbars, heroes, testimonials, contact sections) are paid
or full layouts, so none is installed.

## Finding components

```bash
npx shadcn@latest search @shadcn-space -q "navbar"
npx shadcn@latest view @shadcn-space/<name>
npx shadcn@latest add @shadcn-space/<name>
```

Use the plain names (Base UI), not the `radix/` ones. Items marked `isPro` need a
paid licence. Follow the checklist in `DESIGN.md` before using one.
