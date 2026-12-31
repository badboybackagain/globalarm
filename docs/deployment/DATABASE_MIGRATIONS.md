# Database and migrations

MySQL through Prisma ORM **7.10.1**. Prisma Migrate is the only way the schema
changes. There are no models or migrations yet.

> Do not follow Prisma's "update to 8" message. In Prisma 8.0, MySQL support is
> Early Access and `prisma migrate deploy` was removed. Version 7 is supported
> until June 2028.

## Local setup

MySQL 8.0 is already installed and running on the development computer. Sign in as
an administrator (MySQL Workbench works) and run this once, with your own password:

```sql
CREATE DATABASE globalarm_dev CHARACTER SET utf8mb4;
CREATE DATABASE globalarm_shadow_dev CHARACTER SET utf8mb4;
CREATE USER 'globalarm_dev'@'localhost' IDENTIFIED BY 'CHOOSE_A_PASSWORD';
GRANT ALL ON globalarm_dev.* TO 'globalarm_dev'@'localhost';
GRANT ALL ON globalarm_shadow_dev.* TO 'globalarm_dev'@'localhost';
```

Copy `.env.example` to `.env.local`, fill in both URLs, then run
`npm run db:migrate:status`.

The second database is Prisma's shadow database. Prisma wipes it whenever it
creates a migration, so it must never hold real data.

## Changing the schema

1. Edit `prisma/schema.prisma`.
2. Run `npm run db:migrate:dev -- --name short_description`.
3. **Read the generated SQL** in `prisma/migrations`. Look for `DROP`, changed
   types, and new required columns without a default.
4. Test the site locally.
5. Commit the schema and migration together, and open a pull request.

Never edit or delete a migration that has reached `main`. Add a new one.

| Command                     | Use                                         |
| --------------------------- | ------------------------------------------- |
| `npm run db:generate`       | Rebuild Prisma Client after a schema change |
| `npm run db:validate`       | Check the schema                            |
| `npm run db:migrate:dev`    | Create and apply a migration locally        |
| `npm run db:migrate:deploy` | Apply committed migrations; used by Enhance |
| `npm run db:migrate:status` | List pending or failed migrations           |
| `npm run db:studio`         | Browse local data                           |

## Safety checks

`prisma.config.ts` checks every Prisma command, including ones typed directly.

| Environment                   | Allowed                                                          |
| ----------------------------- | ---------------------------------------------------------------- |
| Development (`APP_ENV` unset) | A database on this computer whose name ends in `_dev` or `_test` |
| Staging or production         | Only `migrate deploy`, `migrate status` and `migrate resolve`    |

For staging and production, the command must also run in an Enhance release folder
linked to the shared environment file, and `RELEASE_DATABASE` must match the
database name. `db push` is refused everywhere. The site applies the same
development and release rules before it connects.

These checks prevent mistakes. They do not stop someone who edits the code or uses
another config file, so restricted database logins still matter.

## Safe production changes

The live version keeps running while a release applies its migration, so each
migration must work with **both** versions of the code. Spread risky changes over
several releases:

1. **Add:** new tables, or columns that are optional or have a default.
2. **Move:** write to both places, copy old data, then read from the new place.
3. **Remove:** drop the old column in a later release, once nothing uses it.

Renaming is a remove plus an add. Take and check a backup before removing or
converting data, or changing a large table.

## When a migration fails

The deployment stops and the current version stays live. MySQL saves each schema
statement as it runs, so **a failed migration can be half applied**, and Prisma
refuses further migrations until it is resolved.

1. Check that no other deployment is still running. A second deployment also
   reports a "failed" migration while the first is working. If one is running, wait
   and check again. Do not run `resolve`.
2. Back up the database.
3. Compare the real tables with `migration.sql` to see which statements ran.
4. Then either:
   - undo those statements by hand, and run
     `npx --no-install prisma migrate resolve --rolled-back <migration>`; or
   - finish the remaining statements by hand, and run
     `npx --no-install prisma migrate resolve --applied <migration>`.
5. Fix the cause through a pull request and deploy again.

On the server, run these from the failed release's own folder. The live release
does not contain the new migration.

If Enhance cancels a deployment because a newer one started, a migration may be cut
off halfway. Use the same steps. To avoid it, merge one pull request at a time and
wait for its deployment to finish.

Never set `PRISMA_SCHEMA_DISABLE_ADVISORY_LOCK`. It removes the protection against
two migrations running together.

## Rolling back

Returning to an older release does **not** undo database changes or restore
uploaded files. There is no automatic database rollback, on purpose. Correct the
schema with a new migration, or restore a backup and accept losing newer data.

## A database that already has tables

Do not run a first migration against it. Get approval to inspect it, then:

1. Read its structure into a local schema and compare it with ours.
2. Create a `0_init` migration describing what already exists, using
   `prisma migrate diff --from-empty --to-schema prisma/schema.prisma --script`.
3. Mark it as already applied with `prisma migrate resolve --applied 0_init`.
