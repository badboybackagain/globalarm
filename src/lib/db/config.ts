export type DatabaseConfig = {
  host: string;
  port: number;
  database: string;
  user: string;
  password: string;
  connectionLimit: number;
  ssl: { rejectUnauthorized: true; ca?: string } | undefined;
};

type Environment = Record<string, string | undefined>;

const REQUIRED = ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"] as const;

function readInteger(
  env: Environment,
  name: string,
  fallback: number,
  max: number,
): number {
  const raw = env[name]?.trim();
  if (!raw) return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > max) {
    throw new Error(`${name} must be a whole number from 1 to ${max}.`);
  }
  return value;
}

function readSsl(env: Environment): DatabaseConfig["ssl"] {
  const mode = env.DB_SSL?.trim() || "false";
  if (mode === "false") return undefined;
  if (mode !== "true") throw new Error('DB_SSL must be "true" or "false".');
  // Hosting panels often accept only single-line values, so allow "\n".
  const ca = env.DB_SSL_CA?.trim().replaceAll("\\n", "\n");
  return ca ? { rejectUnauthorized: true, ca } : { rejectUnauthorized: true };
}

/** Errors name the variables at fault and never include their values. */
export function readDatabaseConfig(env: Environment): DatabaseConfig {
  const missing = REQUIRED.filter((name) => !env[name]?.trim());
  if (missing.length > 0) {
    throw new Error(
      `Database is not configured. Missing: ${missing.join(", ")}.`,
    );
  }
  return {
    host: env.DB_HOST!.trim(),
    port: readInteger(env, "DB_PORT", 3306, 65535),
    database: env.DB_NAME!.trim(),
    user: env.DB_USER!.trim(),
    password: env.DB_PASSWORD!,
    connectionLimit: readInteger(env, "DB_CONNECTION_LIMIT", 5, 100),
    ssl: readSsl(env),
  };
}
