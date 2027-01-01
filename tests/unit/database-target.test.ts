import assert from "node:assert/strict";
import { test } from "node:test";

import {
  assertCommandAllowed,
  resolveDatabaseTarget,
} from "../../src/lib/db/target.ts";

const local = {
  DATABASE_URL: "mysql://dev:local-secret@127.0.0.1:3306/globalarm_dev",
};
const release = {
  APP_ENV: "production",
  RELEASE_DATABASE: "globalarm_live",
  DATABASE_URL: "mysql://app:live-secret@db.internal:3306/globalarm_live",
};
const allowed = (command: string, env: object, isRelease = false) =>
  assertCommandAllowed(command.split(" "), { ...env }, isRelease);

test("accepts a local development database", () => {
  assert.equal(resolveDatabaseTarget(local).kind, "development");
});

test("refuses anything that is not clearly a local development database", () => {
  for (const url of [
    "mysql://u:p@db.internal:3306/globalarm_dev", // remote host
    "mysql://u:p@127.0.0.1:3307/globalarm_live", // e.g. a tunnel to production
    "mysql://u:p@localhost.example.com/globalarm_dev",
  ]) {
    assert.throws(() => resolveDatabaseTarget({ DATABASE_URL: url }));
  }
});

test("refuses missing, malformed or non-MySQL URLs without echoing them", () => {
  for (const DATABASE_URL of [
    undefined,
    " ",
    "local-secret",
    "postgresql://u:local-secret@127.0.0.1/globalarm_dev",
    "mysql://u:local-secret@127.0.0.1",
  ]) {
    assert.throws(
      () => resolveDatabaseTarget({ DATABASE_URL }),
      (error: Error) =>
        error.message.includes("DATABASE_URL") &&
        !error.message.includes("local-secret") &&
        !JSON.stringify(Object.entries(error)).includes("local-secret"),
    );
  }
});

test("a release must name the database it expects", () => {
  assert.equal(resolveDatabaseTarget(release).kind, "release");
  for (const RELEASE_DATABASE of [undefined, "globalarm_staging"]) {
    assert.throws(
      () => resolveDatabaseTarget({ ...release, RELEASE_DATABASE }),
      /RELEASE_DATABASE/,
    );
  }
  assert.throws(
    () => resolveDatabaseTarget({ ...release, APP_ENV: "prod" }),
    /APP_ENV/,
  );
});

test("a migration login must use the same database as the site", () => {
  const url = (host: string, name: string) => ({
    ...release,
    MIGRATION_DATABASE_URL: `mysql://migrate:x@${host}/${name}`,
  });
  assert.equal(
    resolveDatabaseTarget(url("db.internal:3306", "globalarm_live"))
      .migrationUrl,
    "mysql://migrate:x@db.internal:3306/globalarm_live",
  );
  assert.throws(() => resolveDatabaseTarget(url("db.internal", "other")));
  assert.throws(() =>
    resolveDatabaseTarget(url("elsewhere", "globalarm_live")),
  );
});

test("the shadow database is local, separate and never used in a release", () => {
  const shadow = "mysql://dev:x@127.0.0.1:3306/globalarm_shadow_dev";
  assert.equal(
    resolveDatabaseTarget({ ...local, SHADOW_DATABASE_URL: shadow }).shadowUrl,
    shadow,
  );
  assert.throws(() =>
    resolveDatabaseTarget({
      ...local,
      SHADOW_DATABASE_URL: local.DATABASE_URL,
    }),
  );
  assert.throws(() =>
    resolveDatabaseTarget({ ...release, SHADOW_DATABASE_URL: shadow }),
  );
});

test("commands that need no database always run", () => {
  for (const command of ["generate", "validate", "format", "--version"]) {
    assert.equal(allowed(command, {}), undefined);
  }
});

test("development allows migration work but not db push", () => {
  for (const command of [
    "migrate dev --name init",
    "migrate deploy",
    "migrate reset",
    "migrate status",
    "studio",
  ]) {
    assert.equal(allowed(command, local)?.kind, "development");
  }
  assert.throws(() => allowed("db push", local), /db push/);
});

test("a release allows only deploy, status and resolve, from a release folder", () => {
  for (const command of [
    "migrate deploy",
    "migrate status",
    "migrate resolve --rolled-back x",
  ]) {
    assert.equal(allowed(command, release, true)?.kind, "release");
    assert.throws(() => allowed(command, release, false), /release folder/);
  }
  for (const command of [
    "migrate dev",
    "migrate reset --force",
    "db push",
    "db seed",
    "db execute --file x.sql",
    "studio",
    "something new",
  ]) {
    assert.throws(() => allowed(command, release, true), /not allowed/);
  }
});

test("a URL on the command line cannot bypass the checks", () => {
  for (const flag of ["--url mysql://x", "--url=mysql://x"]) {
    assert.throws(() => allowed(`migrate deploy ${flag}`, local), /--url/);
  }
});
