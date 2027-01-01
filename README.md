# GlobalARM Corporate Services

Corporate website built with Next.js, TypeScript, Tailwind CSS, MySQL and Prisma.

Status: the public website is built and awaiting content approval. The enquiry form
is a preview: it sends and stores nothing.

## Start

Needs Node.js 22.20 or newer.

```bash
npm ci
npm run dev
```

The first run downloads the Satoshi font from Fontshare, because its licence does
not allow the files in this repository. No database is needed
yet. To set one up, see [database and migrations](docs/deployment/DATABASE_MIGRATIONS.md).

## Commands

| Command                              | Does                                 |
| ------------------------------------ | ------------------------------------ |
| `npm run build` then `npm run start` | Production build and server          |
| `npm run lint`, `npm run typecheck`  | Static checks                        |
| `npm test`                           | Unit tests                           |
| `npm run test:e2e`                   | Browser tests against the last build |
| `npm run db:migrate:dev`             | Create and apply a local migration   |
| `npm run format`                     | Format all files                     |

Before the first browser test, run
`npx playwright install chromium --only-shell`.

## Content and release switches

Page text lives in `src/content`, contact details in `src/config/site.ts`.

An item with a `review` field is waiting for the client's approval. It is left out of
every build unless `SHOW_REVIEW_CONTENT=true`, and always left out when
`APP_ENV=production`. Use that switch only for a private review site behind a password.
Search engines are blocked until production also sets `SITE_INDEXING=allow`. All of
these are read during the build, so changing one needs a new build.

Work on `sujal-dev`. `main` is production: see the
[Git workflow](docs/engineering/GIT_WORKFLOW.md).

## Read next

- [AGENTS.md](AGENTS.md): engineering rules
- [DESIGN.md](DESIGN.md) and [ANIMATION.md](ANIMATION.md)
- [Architecture](docs/engineering/ARCHITECTURE.md)
- [Enhance deployment](docs/deployment/ENHANCE_DEPLOYMENT.md)
