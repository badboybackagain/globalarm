import "server-only";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";

import { PrismaClient } from "@/generated/prisma/client";

import { readDatabaseConfig } from "./config";

// Kept on globalThis so development reloads reuse one connection pool.
const store = globalThis as typeof globalThis & {
  __globalarmPrisma?: PrismaClient;
};

/**
 * Returns the shared Prisma Client, creating it on first use. Importing this
 * module reads no configuration, so builds work without a database.
 */
export function getPrisma(): PrismaClient {
  store.__globalarmPrisma ??= new PrismaClient({
    adapter: new PrismaMariaDb(readDatabaseConfig(process.env)),
  });
  return store.__globalarmPrisma;
}
