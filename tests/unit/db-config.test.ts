import assert from "node:assert/strict";
import { test } from "node:test";

import { readDatabaseConfig } from "../../src/lib/db/config.ts";

const complete = {
  DB_HOST: "db.example.test",
  DB_NAME: "example",
  DB_USER: "example_user",
  DB_PASSWORD: "not-a-real-password",
};

test("reads a complete configuration and applies defaults", () => {
  assert.deepEqual(readDatabaseConfig(complete), {
    host: "db.example.test",
    port: 3306,
    database: "example",
    user: "example_user",
    password: "not-a-real-password",
    connectionLimit: 5,
    ssl: undefined,
  });
});

test("names every missing variable without revealing values", () => {
  assert.throws(
    () => readDatabaseConfig({ DB_USER: "example_user", DB_PASSWORD: " " }),
    (error: Error) => {
      assert.match(error.message, /DB_HOST, DB_NAME, DB_PASSWORD/);
      assert.doesNotMatch(error.message, /example_user/);
      return true;
    },
  );
});

test("keeps the password exactly as supplied", () => {
  const config = readDatabaseConfig({ ...complete, DB_PASSWORD: " a b " });
  assert.equal(config.password, " a b ");
});

test("rejects invalid numbers", () => {
  for (const DB_PORT of ["abc", "0", "70000", "33.6"]) {
    assert.throws(
      () => readDatabaseConfig({ ...complete, DB_PORT }),
      /DB_PORT/,
    );
  }
  assert.throws(
    () => readDatabaseConfig({ ...complete, DB_CONNECTION_LIMIT: "0" }),
    /DB_CONNECTION_LIMIT/,
  );
});

test("verifies certificates when TLS is on, with an optional CA", () => {
  assert.deepEqual(readDatabaseConfig({ ...complete, DB_SSL: "true" }).ssl, {
    rejectUnauthorized: true,
  });
  assert.deepEqual(
    readDatabaseConfig({
      ...complete,
      DB_SSL: "true",
      DB_SSL_CA: "line1\\nline2",
    }).ssl,
    { rejectUnauthorized: true, ca: "line1\nline2" },
  );
});

test("rejects an unrecognised DB_SSL value instead of silently disabling TLS", () => {
  assert.throws(
    () => readDatabaseConfig({ ...complete, DB_SSL: "yes" }),
    /DB_SSL/,
  );
});
