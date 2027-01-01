import assert from "node:assert/strict";
import fs from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test, type TestContext } from "node:test";

import {
  isReleaseFolder,
  prepareRelease,
} from "../../scripts/release-folder.mjs";

// Enhance runs Linux. Windows blocks file links and ignores Unix permissions.
const linuxOnly = {
  skip: process.platform === "win32" && "needs Unix links and permissions",
};
const ID = "3f2b8c1e-4d5a-4b6c-8d7e-9f0a1b2c3d4e";
const ENV = `APP_ENV=production
RELEASE_DATABASE=globalarm_live
DATABASE_URL="mysql://app:live-secret@db.internal:3306/globalarm_live"
`;

function createSite(t: TestContext, env: string | null = ENV) {
  const home = fs.realpathSync(
    fs.mkdtempSync(path.join(tmpdir(), "globalarm-home-")),
  );
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const root = path.join(home, "deploys", ID);
  const shared = path.join(home, "shared");
  fs.mkdirSync(root, { recursive: true });
  fs.mkdirSync(shared);
  fs.writeFileSync(path.join(root, "package.json"), '{"name":"globalarm"}');
  if (env !== null) fs.writeFileSync(path.join(shared, ".env.local"), env);
  const prepare = (overrides = {}) =>
    prepareRelease({
      root,
      expectedHome: home,
      uid: process.getuid?.(),
      ...overrides,
    });
  return { home, root, shared, prepare };
}

test("refuses a folder that is not an Enhance release", (t) => {
  const { home, prepare } = createSite(t);
  const wrongId = path.join(home, "deploys", "latest");
  const wrongParent = path.join(home, "sites", ID);
  for (const root of [wrongId, wrongParent]) {
    fs.mkdirSync(root, { recursive: true });
    assert.throws(() => prepare({ root }), /not an Enhance release/);
  }
  assert.equal(isReleaseFolder(process.cwd()), false);
});

test("refuses a release outside the user's home, or of another project", (t) => {
  const { root, prepare } = createSite(t);
  assert.throws(() => prepare({ expectedHome: tmpdir() }), /home directory/);
  fs.writeFileSync(path.join(root, "package.json"), '{"name":"other"}');
  assert.throws(() => prepare(), /GlobalARM/);
});

test("refuses to run without the shared environment file", (t) => {
  const { prepare, shared } = createSite(t, null);
  assert.throws(() => prepare(), /is missing/);
  assert.deepEqual(fs.readdirSync(shared), []);
});

test("refuses incomplete or development settings without printing them", (t) => {
  for (const env of [
    "",
    ENV.replace("RELEASE_DATABASE=globalarm_live\n", ""),
    'DATABASE_URL="mysql://u:live-secret@127.0.0.1/globalarm_dev"',
    ENV.replace("live-secret", "live-secret$1"),
  ]) {
    const { prepare, root } = createSite(t, env);
    assert.throws(
      () => prepare(),
      (error: Error) => !error.message.includes("live-secret"),
    );
    assert.equal(fs.existsSync(path.join(root, ".env.local")), false);
  }
});

test("never replaces an environment file found in the release", (t) => {
  const { prepare, root } = createSite(t);
  const file = path.join(root, ".env.local");
  fs.writeFileSync(file, "KEEP=1");
  assert.throws(() => prepare(), /already exists/);
  assert.equal(fs.readFileSync(file, "utf8"), "KEEP=1");
});

test("refuses files that would override the shared one", (t) => {
  const { prepare, root } = createSite(t);
  fs.writeFileSync(path.join(root, ".env.production"), "");
  assert.throws(() => prepare(), /\.env\.production/);
});

test("refuses to touch the live release", (t) => {
  const { home, prepare, root } = createSite(t);
  // A junction works without special rights on Windows; ignored elsewhere.
  fs.symlinkSync(root, path.join(home, "deploys", "current"), "junction");
  assert.throws(() => prepare(), /already live/);
});

test("refuses a shared folder that is a link", (t) => {
  const { home, prepare, shared } = createSite(t);
  const elsewhere = path.join(home, "elsewhere");
  fs.renameSync(shared, elsewhere);
  fs.symlinkSync(elsewhere, shared, "junction");
  assert.throws(() => prepare(), /not a link/);
});

test(
  "links the shared file, locks permissions and can run twice",
  linuxOnly,
  (t) => {
    const { prepare, root, shared } = createSite(t);
    const file = path.join(shared, ".env.local");
    fs.chmodSync(shared, 0o755);
    fs.chmodSync(file, 0o644);
    prepare();
    prepare();
    assert.equal(
      fs.readlinkSync(path.join(root, ".env.local")),
      "../../shared/.env.local",
    );
    assert.equal(fs.statSync(shared).mode & 0o777, 0o700);
    assert.equal(fs.statSync(file).mode & 0o777, 0o600);
    assert.equal(fs.readFileSync(file, "utf8"), ENV);
    assert.equal(isReleaseFolder(root), true);
  },
);

test("refuses links that lead somewhere unexpected", linuxOnly, (t) => {
  const first = createSite(t);
  const other = path.join(first.home, "other.env");
  fs.writeFileSync(other, ENV);
  fs.symlinkSync(other, path.join(first.root, ".env.local"));
  assert.throws(() => first.prepare(), /does not link/);

  const second = createSite(t, null);
  const outside = path.join(second.home, "outside.env");
  fs.writeFileSync(outside, ENV);
  fs.symlinkSync(outside, path.join(second.shared, ".env.local"));
  assert.throws(() => second.prepare(), /not a link/);
});
