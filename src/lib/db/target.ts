// Decides which database the environment points at and what may be done to it.
// Used by the site, prisma.config.ts and the Enhance release script, which runs
// before dependencies are installed: use only Node.js built-ins here.

type Environment = Record<string, string | undefined>;

export type DatabaseTarget = {
  kind: "development" | "release";
  url: URL;
  /** Login for schema changes. Falls back to the site's own login. */
  migrationUrl: string;
  shadowUrl: string | undefined;
};

const LOOPBACK = new Set(["127.0.0.1", "localhost", "[::1]"]);
const DEVELOPMENT_NAME = /_(dev|test)$/;

const OFFLINE_COMMANDS = new Set([
  "",
  "generate",
  "validate",
  "format",
  "version",
]);
const DEVELOPMENT_COMMANDS = new Set([
  "migrate dev",
  "migrate deploy",
  "migrate status",
  "migrate reset",
  "migrate resolve",
  "migrate diff",
  "db pull",
  "db execute",
  "db seed",
  "studio",
]);
const RELEASE_COMMANDS = new Set([
  "migrate deploy",
  "migrate status",
  "migrate resolve",
]);

/** Errors name the variable at fault and never include its value. */
function parseUrl(env: Environment, name: string): URL | undefined {
  const raw = env[name]?.trim();
  if (!raw) return undefined;
  // URL.parse returns null; `new URL` would attach the password to its error.
  const url = URL.parse(raw);
  if (
    url?.protocol !== "mysql:" ||
    !url.hostname ||
    !/^\/[^/]+$/.test(url.pathname)
  ) {
    throw new Error(
      `${name} must look like mysql://USER:PASSWORD@HOST:3306/DATABASE, with special characters in the password percent-encoded.`,
    );
  }
  return url;
}

export const databaseName = (url: URL) =>
  decodeURIComponent(url.pathname.slice(1));
export const isLoopback = (url: URL) => LOOPBACK.has(url.hostname);

const sameDatabase = (a: URL, b: URL) =>
  a.hostname === b.hostname &&
  (a.port || "3306") === (b.port || "3306") &&
  databaseName(a) === databaseName(b);

function assertDevelopmentUrl(name: string, url: URL) {
  if (!isLoopback(url) || !DEVELOPMENT_NAME.test(databaseName(url))) {
    throw new Error(
      `${name} is not a local development database. The host must be 127.0.0.1 or localhost, and the name must end in _dev or _test.`,
    );
  }
}

export function resolveDatabaseTarget(env: Environment): DatabaseTarget {
  const appEnv = env.APP_ENV?.trim() || "development";
  if (!["development", "staging", "production"].includes(appEnv)) {
    throw new Error("APP_ENV must be development, staging or production.");
  }

  const url = parseUrl(env, "DATABASE_URL");
  if (!url) throw new Error("DATABASE_URL is not set. See .env.example.");
  const migration = parseUrl(env, "MIGRATION_DATABASE_URL");
  const shadow = parseUrl(env, "SHADOW_DATABASE_URL");

  if (migration && !sameDatabase(url, migration)) {
    throw new Error(
      "MIGRATION_DATABASE_URL must use the same host, port and database as DATABASE_URL.",
    );
  }

  if (appEnv === "development") {
    assertDevelopmentUrl("DATABASE_URL", url);
    if (shadow) {
      assertDevelopmentUrl("SHADOW_DATABASE_URL", shadow);
      if (sameDatabase(url, shadow)) {
        throw new Error(
          "SHADOW_DATABASE_URL must be a separate database, because Prisma wipes it.",
        );
      }
    }
  } else {
    if (databaseName(url) !== env.RELEASE_DATABASE?.trim()) {
      throw new Error(
        `RELEASE_DATABASE must be set to the exact database name in DATABASE_URL when APP_ENV is ${appEnv}.`,
      );
    }
    if (shadow) {
      throw new Error("SHADOW_DATABASE_URL must not be set in a release.");
    }
  }

  return {
    kind: appEnv === "development" ? "development" : "release",
    url,
    migrationUrl: (env.MIGRATION_DATABASE_URL?.trim() ||
      env.DATABASE_URL?.trim())!,
    shadowUrl: env.SHADOW_DATABASE_URL?.trim() || undefined,
  };
}

/**
 * Checks a Prisma CLI command before it runs. Returns the target, or undefined
 * for commands that never connect. Unknown commands are refused.
 */
export function assertCommandAllowed(
  args: string[],
  env: Environment,
  isReleaseFolder: boolean,
): DatabaseTarget | undefined {
  const words = args.filter((arg) => !arg.startsWith("-"));
  if (OFFLINE_COMMANDS.has(words[0] ?? "")) return undefined;

  const override = args.find((arg) => /^--(shadow-database-)?url\b/.test(arg));
  if (override) {
    throw new Error(
      `${override.split("=")[0]} is not allowed. Set the database in the environment file.`,
    );
  }

  const command =
    words[0] === "studio" ? "studio" : words.slice(0, 2).join(" ");
  const target = resolveDatabaseTarget(env);
  const permitted =
    target.kind === "release" ? RELEASE_COMMANDS : DEVELOPMENT_COMMANDS;
  if (!permitted.has(command)) {
    throw new Error(
      `prisma ${command} is not allowed against a ${target.kind} database. See docs/deployment/DATABASE_MIGRATIONS.md.`,
    );
  }
  if (target.kind === "release" && !isReleaseFolder) {
    throw new Error(
      "Release databases can be changed only from an Enhance release folder.",
    );
  }
  return target;
}
