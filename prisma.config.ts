// Loaded by every Prisma command, so its safety checks also cover commands typed
// directly, such as `npx prisma migrate reset`.
import nextEnv from "@next/env";
import { defineConfig } from "prisma/config";

import { isReleaseFolder } from "./scripts/release-folder.mjs";
import { assertCommandAllowed } from "./src/lib/db/target.ts";

const root = import.meta.dirname;

// Prisma does not read .env files. This loads them exactly as Next.js does.
nextEnv.loadEnvConfig(root, false, { info() {}, error: console.error });

const target = assertCommandAllowed(
  process.argv.slice(2),
  process.env,
  isReleaseFolder(root),
);

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  datasource: target && {
    url: target.migrationUrl,
    ...(target.shadowUrl && { shadowDatabaseUrl: target.shadowUrl }),
  },
});
