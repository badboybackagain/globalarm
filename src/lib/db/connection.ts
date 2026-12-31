import "server-only";

import {
  createPool,
  type ExecuteValues,
  type Pool,
  type ResultSetHeader,
  type RowDataPacket,
} from "mysql2/promise";

import { readDatabaseConfig } from "./config";

// Kept on globalThis so development reloads reuse one pool.
const store = globalThis as typeof globalThis & { __globalarmPool?: Pool };

/**
 * Returns the shared pool, creating it on first use. Importing this module
 * never reads configuration or connects, so builds work without a database.
 */
export function getPool(): Pool {
  store.__globalarmPool ??= createPool({
    ...readDatabaseConfig(process.env),
    waitForConnections: true,
    enableKeepAlive: true,
    charset: "utf8mb4",
    timezone: "Z",
  });
  return store.__globalarmPool;
}

/** Runs a prepared statement. Pass user input through `values`, never `sql`. */
export async function query<
  T extends RowDataPacket[] | ResultSetHeader = RowDataPacket[],
>(sql: string, values: ExecuteValues = []): Promise<T> {
  const [result] = await getPool().execute<T>(sql, values);
  return result;
}
