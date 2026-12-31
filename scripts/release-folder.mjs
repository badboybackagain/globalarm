// Finds and prepares an Enhance release folder. Runs before `npm ci`, so it uses
// only Node.js built-ins.
//
//   <website-home>/shared/.env.local         created once by hand, kept forever
//   <website-home>/deploys/<uuid>/           one folder per deployment
//   <website-home>/deploys/current           symlink to the live release
import fs from "node:fs";
import path from "node:path";
import { parseEnv } from "node:util";

import { resolveDatabaseTarget } from "../src/lib/db/target.ts";

const RELEASE_ID =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ENV_FILE = ".env.local";

/** @param {string} file */
const lstat = (file) => fs.lstatSync(file, { throwIfNoEntry: false });

/** @param {string} file */
function realpath(file) {
  try {
    return fs.realpathSync(file);
  } catch {
    return undefined;
  }
}

/**
 * The website home if `root` is laid out as an Enhance release, else undefined.
 * @param {string} root
 */
function findHome(root) {
  const release = realpath(root);
  if (!release || !RELEASE_ID.test(path.basename(release))) return undefined;
  const deploys = path.dirname(release);
  if (path.basename(deploys) !== "deploys") return undefined;
  return path.dirname(deploys);
}

/**
 * True only for a release whose environment comes from the shared folder.
 * @param {string} root
 */
export function isReleaseFolder(root) {
  const home = findHome(root);
  if (!home) return false;
  const shared = path.join(home, "shared", ENV_FILE);
  return (
    lstat(path.join(root, ENV_FILE))?.isSymbolicLink() === true &&
    lstat(shared)?.isFile() === true &&
    realpath(path.join(root, ENV_FILE)) === realpath(shared)
  );
}

/**
 * Refuses links and files owned by someone else, then removes group and public
 * access.
 * @param {string} target
 * @param {"directory" | "file"} type
 * @param {number} mode
 * @param {number | undefined} uid
 */
function secure(target, type, mode, uid) {
  const stat = lstat(target);
  if (!stat) {
    throw new Error(
      `${target} is missing. Create it once, as described in docs/deployment/PERSISTENT_STORAGE.md.`,
    );
  }
  if (!(type === "file" ? stat.isFile() : stat.isDirectory())) {
    throw new Error(`${target} must be a real ${type}, not a link.`);
  }
  if (type === "file" && stat.nlink !== 1) {
    throw new Error(`${target} must not have other hard links.`);
  }
  if (uid !== undefined && stat.uid !== uid) {
    throw new Error(`${target} must belong to the website user.`);
  }
  if ((stat.mode & 0o777) !== mode) fs.chmodSync(target, mode);
}

/**
 * Checks the release folder and links the shared environment file into it. Safe
 * to run again. Never creates, changes or prints the shared file.
 * @param {{ root: string, expectedHome: string, uid?: number }} options
 */
export function prepareRelease({ root, expectedHome, uid }) {
  const home = findHome(root);
  if (!home) {
    throw new Error(
      "This is not an Enhance release folder (<website-home>/deploys/<id>).",
    );
  }
  if (home !== realpath(expectedHome)) {
    throw new Error(
      "The release is not inside this user's home directory. If that is correct, set WEBSITE_HOME to the website's home directory.",
    );
  }
  const project = JSON.parse(
    fs.readFileSync(path.join(root, "package.json"), "utf8"),
  );
  if (project.name !== "globalarm") {
    throw new Error("This release does not contain the GlobalARM project.");
  }
  if (realpath(path.join(home, "deploys", "current")) === realpath(root)) {
    throw new Error("This release is already live. Start a new deployment.");
  }

  const sharedFolder = path.join(home, "shared");
  const sharedFile = path.join(sharedFolder, ENV_FILE);
  secure(sharedFolder, "directory", 0o700, uid);
  secure(sharedFile, "file", 0o600, uid);

  const env = parseEnv(fs.readFileSync(sharedFile, "utf8"));
  if (resolveDatabaseTarget(env).kind !== "release") {
    throw new Error(
      "APP_ENV must be staging or production in the shared file.",
    );
  }
  // Next.js expands $NAME inside values, which would silently change a password.
  for (const name of ["DATABASE_URL", "MIGRATION_DATABASE_URL"]) {
    if (env[name]?.includes("$")) {
      throw new Error(`${name} contains "$". Write it as %24.`);
    }
  }

  // These would take priority over the shared file.
  for (const name of [".env.production", ".env.production.local"]) {
    if (lstat(path.join(root, name))) {
      throw new Error(`Remove ${name}: releases use only the shared file.`);
    }
  }

  const link = path.join(root, ENV_FILE);
  const existing = lstat(link);
  if (!existing) {
    fs.symlinkSync(path.join("..", "..", "shared", ENV_FILE), link);
  } else if (!existing.isSymbolicLink()) {
    throw new Error(`${ENV_FILE} already exists in the release. Remove it.`);
  }
  if (!isReleaseFolder(root)) {
    throw new Error(`${ENV_FILE} does not link to the shared file.`);
  }
}
