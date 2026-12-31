# Setup report

Phase 00B replaced the database layer and added the release process. Where the
Phase 00 section below differs, this section applies.

## Phase 00B: database, Git and deployment

31 December 2026. Tested locally. Nothing has been pushed or deployed, and no
production database has been contacted.

| Requirement                        | Status  | Evidence                                                     |
| ---------------------------------- | ------- | ------------------------------------------------------------ |
| `sujal-dev` branch                 | PASS    | Created from `main`, which stays at the Phase 00 baseline    |
| Commit author                      | PASS    | `Sujalofficial`                                              |
| Prisma 7.10.1 with MySQL           | PASS    | Schema valid and client generated; no models yet             |
| Prisma in the running site         | PASS    | Wrote and read a row on a disposable MySQL 8.4               |
| Server-only client                 | PASS    | Importing it in browser code fails the build                 |
| Build without a database           | PASS    | Home page also works without one                             |
| Migrations                         | PASS    | Created, applied and checked on a disposable MySQL 8.4       |
| Failed migration recovery          | PASS    | Stopped with an error, blocked retries, then recovered       |
| Two deployments at once            | PASS    | The second stopped with an error; the first finished         |
| Safety checks                      | PASS    | Remote, mismatched and forbidden commands were refused       |
| Unit tests                         | PASS    | 24 passed; 2 need Linux                                      |
| Release script on Linux            | PENDING | Linking and permission tests run first in GitHub Actions     |
| GitHub Actions                     | PENDING | Runs after the first push. Same steps passed in a clean copy |
| `globalarm_dev` on local MySQL 8.0 | PENDING | Needs the MySQL administrator password                       |
| Branch protection                  | PENDING | Set in GitHub after the first push                           |
| Enhance and production database    | PENDING | Needs hosting details                                        |

Changes to Phase 00:

- Removed `mysql2`, `src/lib/db/connection.ts` and the `database` folder.
- Replaced the `DB_*` settings with `DATABASE_URL`.
- npm audit reports 0 vulnerabilities, using two overrides for packages inside
  Prisma's command line tool. Remove them once Prisma updates those packages.

Risks:

1. **The development computer is nearly out of disk space.** Installs failed until
   temporary files were removed.
2. The Enhance reference document mentioned in the brief was not found, so the setup
   follows the brief and Enhance's public documentation.
3. The site and migration logins share one file on the server.
4. The code was tested but not read by a second reviewer.

## Phase 00: foundation

31 December 2026. The foundation is built and tested. Client inputs, a
real database test and hosting checks are outstanding. Nothing has been pushed or deployed.

### Environment

Windows 11, Node.js 24.11.0, npm 11.19.1, Git 2.52.0. The project accepts Node.js
22.20 or newer. The remote repository was reachable, empty and **public**.

### Dependencies

| Area      | Versions                                                                                                                         |
| --------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Framework | Next.js 16.5.3, React 19.3.1, TypeScript 6.0.3                                                                                   |
| Interface | Tailwind CSS 4.3.5, shadcn 4.24.1, Base UI 1.10.0, cn 0.5.2, class-variance-authority 0.7.1, tw-animate-css 1.5.0, Lucide 1.98.0 |
| Motion    | GSAP 3.15.1, @gsap/react 2.1.2, Lenis 1.3.32                                                                                     |
| Data      | mysql2 3.27.0, server-only 0.0.1                                                                                                 |
| Quality   | ESLint 10.17.0, Prettier 3.10.3, Playwright 1.66.1                                                                               |

### Checks

"Clean copy" is an export of only the tracked files to an empty folder, followed by
`npm ci`.

| Requirement                           | Status  | Evidence                                                                        |
| ------------------------------------- | ------- | ------------------------------------------------------------------------------- |
| Git repository, `main`, origin        | PASS    | Remote reachable                                                                |
| Reproducible install                  | PASS    | Clean copy; npm audit found 0 vulnerabilities                                   |
| Lint, types, formatting               | PASS    | Clean copy                                                                      |
| Unit tests                            | PASS    | 8 of 8, in the workspace and clean copy                                         |
| Production build without a database   | PASS    | No `DB_*` variables set                                                         |
| Browser smoke test                    | PASS    | 8 of 8, desktop and mobile; no console, page or network errors                  |
| Satoshi loaded and applied everywhere | PASS    | Both files load from our own origin; form controls and code included            |
| Tailwind and brand tokens             | PASS    | Computed colours checked in the browser                                         |
| GSAP, ScrollTrigger, SplitText, Lenis | PASS    | Temporary page, since removed; Lenis stays off with reduced motion              |
| Database module is server-only        | PASS    | A client import fails the build                                                 |
| Missing database settings             | PASS    | Clear error naming the variables, no values shown                               |
| Real MySQL connection, including TLS  | PENDING | No database available                                                           |
| shadcn/ui on Base UI                  | PASS    | `shadcn info`                                                                   |
| ShadcnSpace registry                  | PASS    | Searched and viewed items; nothing installed                                    |
| 29 agent skills                       | PASS    | 25 listed by Claude Code; 4 are manual, with files and hashes checked only      |
| shadcn MCP server                     | PASS    | Started, connected and searched ShadcnSpace; needs your approval in Claude Code |
| Logo                                  | PASS    | Vector paths from the client PDF; the light version matches its render          |
| No secrets or client data tracked     | PASS    | Staged files scanned                                                            |
| Enhance plan                          | PASS    | Written from Enhance's documentation                                            |
| Enhance hosting                       | PENDING | Needs the provider's answers                                                    |

### MCP

`.mcp.json` configures the official shadcn server for this project, with no
credentials. A direct test connected, listed 7 tools and searched ShadcnSpace.
Claude Code shows it as pending approval: restart Claude Code in this folder and
approve it.

The ShadcnSpace MCP endpoint responds but was not added. The registry already
covers discovery, and its tool descriptions try to impose their own rules on agents.

### Differences from the brief

| Brief                                 | Done instead                                                      |
| ------------------------------------- | ----------------------------------------------------------------- |
| Store Satoshi in the project          | Git-ignored and downloaded at build time with pinned checksums    |
| `docs/business/BUSINESS_BLUEPRINT.md` | Present locally but git-ignored, because the repository is public |
| Install all listed skills             | Three left out, and one is local only. See `SKILLS_INVENTORY.md`  |
| Latest TypeScript                     | 6.0, because the lint tools do not support 7                      |
| Full folder diagram                   | Folders are created when first used                               |

### Risks

1. **Build depends on Fontshare.** If the site is unreachable, or releases a new font
   version, a fresh build stops with instructions.
2. **The project folder is inside OneDrive.** It may sync or lock `node_modules` and
   `.next`. Moving the project outside OneDrive is safer.
3. **ESLint peer warnings.** Three plugins have not declared ESLint 10 support.
   Linting works.
4. **Colours are provisional.** Teal and emerald fail contrast as body text on light
   backgrounds; the tokens include accessible alternatives.
6. **Not independently reviewed.** The code was tested but not read by a second
   reviewer.

## Next steps

1. Approve the first push of `main`, then `sujal-dev`. See `GIT_WORKFLOW.md`.
2. Protect `main` in GitHub.
3. Create the local databases. See `DATABASE_MIGRATIONS.md`.
4. Send the questions in `ENHANCE_DEPLOYMENT.md` to the hosting provider.
5. Test a full release on a staging website before production.
