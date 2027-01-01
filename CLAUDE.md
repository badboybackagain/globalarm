@AGENTS.md

# Claude-specific guidance

Read before the matching work:

- Copy or claims: `docs/business/BUSINESS_BLUEPRINT.md` (local only)
- Any interface: `DESIGN.md` and `docs/design/DESIGN_SYSTEM.md`
- Schema, migrations or environment files: `docs/deployment/DATABASE_MIGRATIONS.md`
- Any motion: `ANIMATION.md` and `docs/design/MOTION_SYSTEM.md`

A local knowledge graph in `graphify-out/` (not in Git) links the client documents,
project docs and code. Use `graphify query "<question>"` for questions that span
several of them, and run `/graphify . --update` after large changes.

## Load the relevant skills first

Load these before design or animation work, not after:

| Work                        | Skills                                                                                  |
| --------------------------- | --------------------------------------------------------------------------------------- |
| New page or section         | `frontend-design`, then `web-design-guidelines` to review                               |
| Components                  | `shadcn`, `shadcnspace`                                                                 |
| GSAP                        | `gsap-core`, `gsap-react`, plus `gsap-timeline`, `gsap-scrolltrigger` or `gsap-plugins` |
| Motion feel and sequencing  | `emil-design-eng`, `choreograph`                                                        |
| Motion review               | `improve-animations`, `gsap-performance`                                                |
| React and Next.js code      | `vercel-react-best-practices`                                                           |
| Supporting graphics, not UI | `infinity-create-graphics`                                                              |

Official GSAP skills decide how GSAP is used. `DESIGN.md` and `ANIMATION.md`
override every skill, including advice to use another font or animation library.

Check `git branch --show-current` before committing: it must be `sujal-dev`. If a
database safety check refuses a command, stop and tell the owner.

Work only on the phase the owner has approved. Stop at its boundary.
