# Git workflow

```text
local work -> sujal-dev -> pull request -> CI passes -> merge to main -> Enhance deploys
```

- Repository: https://github.com/badboybackagain/globalarm
- Commits are authored by `Sujalofficial`.
- `sujal-dev` is for all development. `main` is for production releases only.
- Never push to `main`, force-push, or delete remote branches.

## Before starting work

```bash
git switch sujal-dev
git fetch origin
git merge --ff-only origin/sujal-dev
git merge origin/main
npm ci
npm run db:migrate:dev
```

If the first merge refuses, the two copies of `sujal-dev` have diverged. Run
`git merge origin/sujal-dev` and resolve any conflicts. `npm run db:migrate:dev`
is needed only once the project has migrations.

## Releasing

1. Run the checks in `AGENTS.md`, then `git push origin sujal-dev`.
2. Open a pull request from `sujal-dev` into `main`.
3. Review it, including any `migration.sql`, and wait for `validate` to pass.
4. Merge with **Create a merge commit**. Squashing would make the long-lived
   `sujal-dev` branch conflict with `main` later.

## One-time setup

The GitHub repository starts empty, so `main` needs one direct push. It contains
the reviewed Phase 00 work only. After the owner approves:

```bash
git push -u origin main
git push -u origin sujal-dev
```

Then, in GitHub under Settings > Rules > Rulesets, protect `main`. This is free
for public repositories; private ones need a paid plan.

- Require a pull request before merging.
- Require the `validate` status check, and branches to be up to date. GitHub lists
  the check after it has run once.
- Block force pushes and deletion.
- With one developer, set required approvals to 0. GitHub does not let authors
  approve their own pull requests.
