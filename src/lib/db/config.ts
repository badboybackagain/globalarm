import { readFileSync } from "node:fs";

import { databaseName, isLoopback, resolveDatabaseTarget } from "./target.ts";

const OPTIONS = new Set([
  "connection_limit",
  "sslaccept",
  "sslcert",
  "allowPublicKeyRetrieval",
]);

function readConnectionLimit(raw: string | null): number {
  if (raw === null) return 5;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > 100) {
    throw new Error("connection_limit must be a whole number from 1 to 100.");
  }
  return value;
}

function readSsl(options: URLSearchParams) {
  const mode = options.get("sslaccept");
  const certificate = options.get("sslcert");
  if (mode === null && certificate === null) return undefined;
  if (mode !== "strict") {
    throw new Error("sslaccept must be strict, so certificates are verified.");
  }
  return certificate
    ? { rejectUnauthorized: true, ca: readFileSync(certificate, "utf8") }
    : { rejectUnauthorized: true };
}

/** Turns DATABASE_URL into connection settings for Prisma's MySQL adapter. */
export function readDatabaseConfig(env: Record<string, string | undefined>) {
  const { url } = resolveDatabaseTarget(env);
  const options = url.searchParams;
  for (const name of options.keys()) {
    if (!OPTIONS.has(name)) {
      throw new Error(`DATABASE_URL has an unsupported option: ${name}.`);
    }
  }
  return {
    host: url.hostname.replace(/^\[|\]$/g, ""),
    port: Number(url.port || 3306),
    database: databaseName(url),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    connectionLimit: readConnectionLimit(options.get("connection_limit")),
    ssl: readSsl(options),
    // MySQL 8 logins need this without TLS. Off by default for remote hosts,
    // where an attacker on the network could answer with their own key.
    allowPublicKeyRetrieval:
      isLoopback(url) || options.get("allowPublicKeyRetrieval") === "true",
  };
}
