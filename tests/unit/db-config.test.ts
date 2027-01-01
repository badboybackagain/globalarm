import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

import { readDatabaseConfig } from "../../src/lib/db/config.ts";

const read = (query = "", login = "dev:p%40ss%2F1") =>
  readDatabaseConfig({
    DATABASE_URL: `mysql://${login}@127.0.0.1:3399/globalarm_dev${query}`,
  });

test("decodes the login and applies defaults", () => {
  const config = read();
  assert.equal(config.user, "dev");
  assert.equal(config.password, "p@ss/1");
  assert.equal(config.host, "127.0.0.1");
  assert.equal(config.port, 3399);
  assert.equal(config.database, "globalarm_dev");
  assert.equal(config.connectionLimit, 5);
  assert.equal(config.ssl, undefined);
});

test("reads the connection limit and rejects bad values", () => {
  assert.equal(read("?connection_limit=3").connectionLimit, 3);
  for (const value of ["0", "abc", "1.5", "1000"]) {
    assert.throws(() => read(`?connection_limit=${value}`), /connection_limit/);
  }
});

test("TLS always verifies certificates and can use a private CA", () => {
  assert.deepEqual(read("?sslaccept=strict").ssl, { rejectUnauthorized: true });
  assert.throws(() => read("?sslaccept=accept_invalid_certs"), /sslaccept/);

  const directory = mkdtempSync(path.join(tmpdir(), "globalarm-"));
  try {
    const ca = path.join(directory, "ca.pem");
    writeFileSync(ca, "certificate");
    assert.deepEqual(
      read(`?sslaccept=strict&sslcert=${encodeURIComponent(ca)}`).ssl,
      { rejectUnauthorized: true, ca: "certificate" },
    );
    assert.throws(
      () => read(`?sslcert=${encodeURIComponent(ca)}`),
      /sslaccept/,
    );
  } finally {
    rmSync(directory, { recursive: true });
  }
});

test("rejects unknown options instead of ignoring them", () => {
  assert.throws(() => read("?ssl=true"), /ssl/);
});
