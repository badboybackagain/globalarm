# Deploying to Enhance

A plan only. No hosting account, database or DNS has been touched, and automatic
deployment stays off until the owner approves the first release.

Sources: Enhance docs on [Node.js](https://enhance.com/docs/website-tools/nodejs),
[worker processes](https://enhance.com/docs/website-tools/worker-processes.html),
[GitHub deploy](https://enhance.com/docs/github-deploy/github-deploy-on-enhance)
and [databases](https://enhance.com/docs/database-role/end-user/add-a-database),
read on 31 December 2026. **Ask** marks what those pages do not say.

Related: [database migrations](DATABASE_MIGRATIONS.md),
[persistent files](PERSISTENT_STORAGE.md).

## How a release works

1. A pull request is merged into `main`.
2. Enhance copies the code to a new folder and runs the build command.
3. If every step succeeds, Enhance points `deploys/current` at it and restarts the
   worker. If any step fails, the old version stays live.

GitHub Actions only checks code. Enhance is the only thing that deploys.

## 1. Confirm with the hosting provider

- [ ] Node.js is enabled. Packages created before 22 September 2025 have it off.
- [ ] "Allow Worker processes" is enabled on the package.
- [ ] Node.js 22.20 or newer, or 24.11 or newer, for **both** the build and worker.
- [ ] **Ask:** SSH access as the website user, and the full home directory path.
- [ ] **Ask:** memory, CPU and time limits for builds. `next build` can need over
      1 GB.
- [ ] **Ask:** outbound HTTPS to `registry.npmjs.org`, `api.fontshare.com` and
      `binaries.prisma.sh`.
- [ ] **Ask:** MySQL or MariaDB, version, hostname, connection limit and TLS.
- [ ] **Ask:** whether the build can reach the database.
- [ ] **Ask:** backup schedule and retention.

## 2. Create the database

1. Go to Websites > (site) > Databases > Add database. Use an empty database.
2. Add a user for the site with only `SELECT`, `INSERT`, `UPDATE` and `DELETE`.
   Enhance selects all privileges by default.
3. If allowed, add a second user for migrations that also has `CREATE`, `ALTER`,
   `DROP`, `INDEX` and `REFERENCES`.
4. Note the hostname the panel shows. Do not assume `localhost`.

If the database is on another server, ask for TLS and add `?sslaccept=strict` to
both URLs. Add `&sslcert=/full/path/ca.pem` for a private certificate authority. If
MySQL 8 reports a public key error and TLS is not available, ask the provider
before adding `allowPublicKeyRetrieval=true`.

## 3. Create the shared environment file

Follow [persistent files](PERSISTENT_STORAGE.md). Without it, deployments stop at the
first step.

## 4. Connect GitHub

1. Use GitHub connection > Connect, and grant access to this repository only.
2. Track `main`. Never track `sujal-dev` on the production website.
3. **Leave auto deploy off** until the first release is approved.
4. Set the build command:

   ```bash
   node scripts/prepare-enhance-release.mjs && npm ci --include=dev && npm run db:generate && npm run build && npm run db:migrate:deploy
   ```

| Step                | Why                                                                  |
| ------------------- | -------------------------------------------------------------------- |
| Prepare             | Links the shared environment file, which every later step reads      |
| `npm ci`            | Installs exact versions. Build tools and Prisma are dev dependencies |
| `db:generate`       | Creates Prisma Client, which is not in Git                           |
| `build`             | Downloads and verifies Satoshi, then builds. Needs no database       |
| `db:migrate:deploy` | Last, so a failed build never changes the database                   |

If step one says the release is outside the home directory, confirm the real path
and put `WEBSITE_HOME=/that/path` in front of `node`.

## 5. Run the application

| Setting           | Value                                              |
| ----------------- | -------------------------------------------------- |
| Working directory | `deploys/current`                                  |
| Startup command   | `npm run start -- --hostname 0.0.0.0 --port 3000`  |
| Port              | Your choice, 1024–65535, unique within the website |
| Proxy             | On, same port, for the entire website              |

`npm run start` alone uses port 3000 unless `PORT` is set. The proxy port must match.

**Ask** whether to use a worker process or a Node.js app with GitHub deploy. Use one,
not both. Enhance restarts worker processes after a successful deployment.

## 6. Domain and HTTPS

1. Test everything on a staging website first.
2. Make the final domain the **primary** domain: only that one is proxied. Redirect
   aliases to it.
3. Point DNS at Enhance, issue the certificate and redirect HTTP to HTTPS.
4. Remove `robots: { index: false }` from `src/app/layout.tsx` at launch.

## 7. After every deployment

A finished build is not proof that the site works. Check:

- [ ] `curl -sI https://<domain>/` returns 200 over HTTPS.
- [ ] The page loads in a browser with no console errors.
- [ ] The worker log shows no errors and no restart loop.
- [ ] `npm run db:migrate:status`, run in `deploys/current`, reports no pending or
      failed migrations.

The home page does not use the database, so it cannot prove the connection works.
Add a health endpoint with the first feature that does.

Node.js apps in Automatic mode log to `persistent_app_<ID>.log` in the home
directory. The file is replaced at each start. **Ask** where worker logs are kept.

## 8. Rolling back

Enhance does not document a rollback button. Revert the change through a pull
request and let it deploy. The database and uploaded files do not roll back: see
[database migrations](DATABASE_MIGRATIONS.md#rolling-back).

## 9. Backups

- Schedule backups of the database and `shared`. Test a restore before launch.
- Back up before any migration that removes or converts data.
- After a website restore, Enhance does **not** redeploy Node.js apps, and the GitHub
  connection is not included. Reconnect and deploy again.
