# AI skills inventory

29 skills in `.claude/skills`, installed with `skills` CLI 1.13.1 for Claude Code.
`skills-lock.json` pins each commit and hash. To restore them:

```bash
npx skills@1.13.1 install
```

"Listed" means Claude Code showed the skill as available in the setup session.
"Manual" skills are hidden from Claude by their authors and run only when you type
their name, so only their files were checked.

| Skill                         | Source                                        | Revision  | Purpose                         | Status |
| ----------------------------- | --------------------------------------------- | --------- | ------------------------------- | ------ |
| `frontend-design`             | `anthropics/skills`                           | `719bc4d` | Distinctive interface design    | Listed |
| `infinity-create-graphics`    | `infinitytips1212/infinity-animation-library` | `dfe737a` | Supporting graphics, not UI     | Listed |
| `gsap-core`                   | `greensock/gsap-skills`                       | `aed9cfd` | Core API                        | Listed |
| `gsap-timeline`               | `greensock/gsap-skills`                       | `aed9cfd` | Sequencing                      | Listed |
| `gsap-scrolltrigger`          | `greensock/gsap-skills`                       | `aed9cfd` | Scroll-linked motion            | Listed |
| `gsap-react`                  | `greensock/gsap-skills`                       | `aed9cfd` | `useGSAP` and cleanup           | Listed |
| `gsap-plugins`                | `greensock/gsap-skills`                       | `aed9cfd` | SplitText and other plugins     | Listed |
| `gsap-performance`            | `greensock/gsap-skills`                       | `aed9cfd` | Performance                     | Listed |
| `gsap-utils`                  | `greensock/gsap-skills`                       | `aed9cfd` | Helper functions                | Listed |
| `gsap-frameworks`             | `greensock/gsap-skills`                       | `aed9cfd` | Vue and Svelte; not used here   | Listed |
| `emil-design-eng`             | `emilkowalski/skills`                         | `3ee2f06` | Interface polish and motion     | Listed |
| `choreograph`                 | `emilkowalski/skills`                         | `3ee2f06` | Coordinating several elements   | Listed |
| `improve-animations`          | `emilkowalski/skills`                         | `3ee2f06` | Motion audits                   | Listed |
| `animation-vocabulary`        | `emilkowalski/skills`                         | `3ee2f06` | Naming effects                  | Listed |
| `apple-design`                | `emilkowalski/skills`                         | `3ee2f06` | Fluid interaction principles    | Listed |
| `ask-sonner`                  | `emilkowalski/skills`                         | `3ee2f06` | Toast library guide             | Listed |
| `break-ui`                    | `emilkowalski/skills`                         | `3ee2f06` | Worst-case content testing      | Listed |
| `fix-layout-shift`            | `emilkowalski/skills`                         | `3ee2f06` | Layout stability                | Listed |
| `gestures`                    | `emilkowalski/skills`                         | `3ee2f06` | Drag and swipe                  | Listed |
| `mobile-native`               | `emilkowalski/skills`                         | `3ee2f06` | Mobile web details              | Listed |
| `ui-research`                 | `emilkowalski/skills`                         | `3ee2f06` | Researching UI patterns         | Listed |
| `ask-emil`                    | `emilkowalski/skills`                         | `3ee2f06` | Choosing one of these skills    | Manual |
| `learn-taste`                 | `emilkowalski/skills`                         | `3ee2f06` | Saving design feedback as rules | Manual |
| `pick-ui-library`             | `emilkowalski/skills`                         | `3ee2f06` | Choosing a library              | Manual |
| `prototype`                   | `emilkowalski/skills`                         | `3ee2f06` | Comparing UI versions           | Manual |
| `vercel-react-best-practices` | `vercel-labs/agent-skills`                    | `18e8440` | React and Next.js performance   | Listed |
| `web-design-guidelines`       | `vercel-labs/agent-skills`                    | `18e8440` | Accessibility and UI review     | Listed |
| `shadcn`                      | `shadcn-ui/ui`                                | `00d00f6` | Components and theming          | Listed |
| `shadcnspace`                 | `shadcnspace/shadcnspace`                     | `eb86801` | Finding registry components     | Listed |

## Used for the website build

| Skill                                                            | What it changed                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `frontend-design`                                                | One bold idea (the arrow). No labels above headings, no identical cards, numbers only on real sequences |
| `emil-design-eng`, `choreograph`                                 | Press and hover timing, short overlaps, nothing blocks use                                              |
| `gsap-core`, `-timeline`, `-react`, `-scrolltrigger`, `-plugins` | `matchMedia`, scoped `useGSAP`, position parameters, SplitText masks and revert                         |
| `gsap-performance`                                               | Reads before writes, no blanket `will-change`, fewer triggers on phones                                 |
| `web-design-guidelines`                                          | Form labels, first-error focus, skip link, image sizes, focus states                                    |
| `fix-layout-shift`                                               | Slow, uncached test at two widths: 0.04 or less                                                         |
| `break-ui`                                                       | 320 px, long unbroken email, long names, Devanagari text                                                |
| `vercel-react-best-practices`                                    | Server components by default, `Suspense` boundaries, small client data                                  |
| `shadcn`, `shadcnspace`                                          | Base UI variants, registry search, licence check                                                        |

Read but not needed: `ui-research` (no outside products were studied),
`animation-vocabulary` (names only), `improve-animations` (its overview; the full audit
was not run) and `infinity-create-graphics` (the photographs needed no made graphics).

## Review notes

- **Not installed:** `animate-expo` and `write-swift` (native apps), and
  `migrate-radix-to-base` (nothing to migrate).
- **`infinity-create-graphics` is git-ignored.** Its repository has no licence, so
  we cannot republish it. It credits the MIT-licensed `charles-skills` project,
  which it includes as a submodule. Restore it with the command above.
- **`shadcn` runs `npx shadcn@latest info`** when it loads and pre-approves
  `shadcn@latest` commands.
- **`shadcnspace`** suggests full-page templates and Pro licence keys. Our rules
  exclude both.
- **`vercel-react-best-practices`** is the real name of the skill the brief calls
  `react-best-practices`.
- Infinity's sample code repeats one fade-up on every section, which `ANIMATION.md`
  rules out. Its Lenis and GSAP ticker pattern informed our provider.

Licences: Apache 2.0 for `frontend-design`, MIT for the rest. See
[THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md).
