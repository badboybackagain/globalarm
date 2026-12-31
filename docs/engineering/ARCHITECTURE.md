# Architecture

One Next.js application serves pages, Route Handlers and database access. It runs
as a single Node.js process on Enhance, with MySQL beside it.

```text
Browser -> Enhance proxy (HTTPS) -> next start -> MySQL
```

## Decisions

| Decision                                   | Reason                                                                                          |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `cacheComponents` and `partialPrefetching` | Defaults in the Next.js 16.5 template. Pages are static unless they read request data.          |
| TypeScript 6.0, not 7                      | `eslint-config-next` supports versions below 6.1.                                               |
| ESLint 10                                  | Next.js template default. Three bundled plugins still declare ESLint 9, so npm prints warnings. |
| Fonts fetched at build time                | The licence forbids distributing Satoshi through a repository.                                  |
| One GSAP entry point                       | Plugins register once, and ESLint blocks direct imports.                                        |
| Custom `cn`                                | The default drops custom sizes such as `text-display`.                                          |
| Lazy database pool                         | Builds and static pages work with no database.                                                  |
| No ORM                                     | No schema exists to justify one.                                                                |
| Skills excluded from Tailwind scanning     | They added about 1 MB of unused CSS.                                                            |

## Reading the database

Call `await connection()` from `next/server`, or read other request data, before
querying in a page or Route Handler. Otherwise Next.js may run the query during
the build.

## Planned folders

Created when first needed: `src/components/{ui,shadcn-space,layout,sections,motion,shared,forms}`,
`src/content`, `src/hooks`, `src/services` (business logic), `src/repositories`
(SQL), `src/validation`, `src/types`, `public/{images,videos,icons}`.
