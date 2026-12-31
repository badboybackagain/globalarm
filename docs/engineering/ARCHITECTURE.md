# Architecture

One Next.js application serves pages, Route Handlers and database access. It runs
as a single Node.js process on Enhance, with MySQL beside it.

```text
Browser -> Enhance proxy (HTTPS) -> next start -> Prisma -> MySQL

sujal-dev -> pull request -> CI -> main -> Enhance build and migrate -> live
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
| Prisma 7.10.1, pinned                      | Prisma 8 supports MySQL only as Early Access and removed `migrate deploy`.                      |
| Lazy Prisma Client                         | Builds and static pages work with no database.                                                  |
| Checks in `prisma.config.ts`               | Every Prisma command loads it, so typed commands are checked too.                               |
| One `DATABASE_URL`                         | The site, Prisma and TLS settings share one value.                                              |
| `@next/env` loads settings                 | Prisma reads `.env.local` exactly as Next.js does.                                              |
| Generated client not in Git                | It is rebuilt before `dev`, `build` and `typecheck`.                                            |
| `overrides` for `effect` and `mysql2`      | Security fixes for packages inside the Prisma command line tool.                                |
| `review` field decides publication         | One place to approve content. Checked at build, so hidden pages do not exist in production.     |
| Contact form does not submit               | No backend or privacy process is approved. It prepares an email in the visitor's own program.   |
| `Suspense` around homepage blocks          | Lets phones start the page in short steps instead of one long one.                              |
| Skills excluded from Tailwind scanning     | They added about 1 MB of unused CSS.                                                            |

## Reading the database

Call `await connection()` from `next/server`, or read other request data, before
querying in a page or Route Handler. Otherwise Next.js may run the query during
the build.

## Planned folders

Created when first needed: `src/components/shadcn-space`, `src/hooks`, `src/services` (business logic), `src/repositories` (Prisma queries), `src/validation`, `src/types`, `public/{images,videos,icons}`.
