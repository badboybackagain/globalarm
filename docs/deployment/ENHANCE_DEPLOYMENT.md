# Deploying to Enhance

A plan only. No hosting account, database or DNS has been touched.

Sources: Enhance docs on [Node.js](https://enhance.com/docs/website-tools/nodejs),
[worker processes](https://enhance.com/docs/website-tools/worker-processes.html),
[GitHub deploy](https://enhance.com/docs/github-deploy/github-deploy-on-enhance.html)
and [databases](https://enhance.com/docs/database-role/end-user/add-a-database),
read on 31 December 2026. **Ask** marks what those pages do not say.

## 1. Confirm with the hosting provider

- [ ] Node.js is enabled on the package. Packages created before 22 September
      2025 have it off by default.
- [ ] Worker processes are allowed on the package. GitHub deploy needs this to
      restart the app.
- [ ] Node.js 22.20 or newer, or 24, can be selected.
- [ ] **Ask:** memory and CPU limits. `next build` can need over 1 GB.
- [ ] **Ask:** outbound HTTPS to `registry.npmjs.org` and `api.fontshare.com`.
- [ ] **Ask:** SSH access, MySQL version, hostname, connection limit and TLS.
- [ ] **Ask:** backup schedule and retention.

## 2. Create the database

1. Go to Websites > (site) > Databases > Add database.
2. Add a user for this site only. All privileges are selected by default. Reduce
   the app user to `SELECT`, `INSERT`, `UPDATE` and `DELETE`.
3. Use a separate user with schema privileges for migrations.
4. Record the hostname the panel shows. Do not assume `localhost`.

## 3. Set environment variables

Set them in the panel, under Advanced > Worker processes > Environment variables.
Names are in `.env.example`.

- Never store values in the repository, in build commands or in `NEXT_PUBLIC_`
  variables.
- If the database is on another server, set `DB_SSL=true`, and `DB_SSL_CA` if the
  provider uses a private certificate authority.
- Keep `DB_CONNECTION_LIMIT` below the provider's limit.
- Restart the app after a change.

## 4. Connect GitHub

1. Use GitHub connection > Connect, and grant access to this repository only.
2. Track `main`. **Turn auto deploy off** until the site has passed review.
3. Set the build command:

   ```bash
   npm ci --include=dev && npm run build
   ```

   Build tools are dev dependencies, so `--include=dev` is required when
   `NODE_ENV=production` is set. The build downloads Satoshi from Fontshare and
   fails if it cannot.

Each deployment gets its own folder, and `deploys/current` points to the latest
successful one. A failed build leaves the running version in place.

## 5. Run the application

| Setting           | Value                                                                |
| ----------------- | -------------------------------------------------------------------- |
| Mode              | Automatic, so Enhance starts and restarts the app                    |
| Working directory | `deploys/current` for GitHub deploys, relative to the home directory |
| Startup command   | `npm run start -- --hostname 0.0.0.0 --port 3000`                    |
| Port              | One you choose, 1024–65535, unique within the website                |
| Proxy             | On, same port, path for the entire website                           |

The port in the command must match the proxy port. Use either a Node.js app or a
worker process, not both. **Ask** which one the provider recommends with GitHub
deploy.

## 6. Domain and HTTPS

1. Test on a staging website first.
2. Make the final domain the **primary** domain: only that one is proxied.
   Redirect aliases to it.
3. Point DNS at Enhance, issue the certificate and redirect HTTP to HTTPS.
   **Ask** where the panel manages certificates.
4. Remove `robots: { index: false }` from `src/app/layout.tsx` at launch.

## 7. Logs and restarts

- In Automatic mode, output goes to `persistent_app_<ID>.log` in the home
  directory. The file is replaced at every start, so copy it before restarting.
- To restart, switch the mode from Automatic to Manual and back.
- Manual mode has no automatic restart and no logs.

## 8. Releases and rollback

1. Merge reviewed work to `main`. Run all checks.
2. Back up the database if the release has a migration, then apply it.
3. Deploy, then check the home page, logs and any form.

Enhance does not document a rollback button. To roll back, revert the commit on
`main` and deploy again. Write migrations so the previous version still works.

## 9. Backups

- Schedule database backups and test a restore before launch.
- After a website restore, Node.js apps are **not** redeployed automatically, and
  the GitHub connection is not included. Reconnect and deploy again.
