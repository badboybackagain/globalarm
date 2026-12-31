# Files that survive deployments

Enhance creates a new folder for every deployment. Anything that must last lives
outside it.

```text
<website-home>/
  shared/
    .env.local                     settings and passwords
  deploys/
    <deployment-id>/
      .env.local -> ../../shared/.env.local
    current -> <deployment-id>     the live release
```

## Create the shared file once

Connect over SSH **as the website user**, not root:

```bash
mkdir -m 700 ~/shared
(umask 077 && nano ~/shared/.env.local)
```

```env
APP_ENV=production
RELEASE_DATABASE=<database name>
DATABASE_URL="mysql://<site user>:<password>@<host>:3306/<database name>"
MIGRATION_DATABASE_URL="mysql://<migration user>:<password>@<host>:3306/<database name>"
```

- Percent-encode special characters in passwords: `@` is `%40`, `/` is `%2F`,
  `#` is `%23`, `$` is `%24`.
- `MIGRATION_DATABASE_URL` is optional. It limits what the site's own login can do,
  but both are in one file, so someone who can read the file has both.
- Do not also set these names in the Enhance panel. Panel values would win.
- Staging needs its own website, `shared` folder, database and logins, with
  `APP_ENV=staging`.

## What the release script does

`scripts/prepare-enhance-release.mjs` runs first in every build. It:

- confirms it is in a new release folder in this user's home, not the live one;
- requires `shared` and `.env.local` to be real, owned by the website user, and not
  links;
- restricts them to that user (modes 700 and 600);
- checks the settings, without printing any values;
- links the file into the release.

It never creates, changes or replaces the shared file. It is safe to run again. If
anything is wrong it stops the deployment.

## Uploaded files, later

`generated-images` and `uploads` are not set up, because nothing uses them yet.
When a feature needs them:

- Create `shared/uploads` and `shared/generated-images`, and extend the release
  script.
- **Do not rely on `public/uploads`.** Next.js serves only the files that were in
  `public` when the site was built. In our test, a file added later returned 404.
  Serve uploads through a Route Handler, or a separate static subdomain on Enhance.
- Keep private client files in a separate folder such as `shared/private`. Never
  link it into `public`. Serve them only after checking permission.
- Never make the release folder, home folder or `shared` the public document root.
- Back up `shared` along with the database.
