import assert from "node:assert/strict";
import { test } from "node:test";

// The module reads its settings once, so each case loads a fresh copy.
let copy = 0;
async function load(env: Record<string, string>) {
  delete process.env.SHOW_REVIEW_CONTENT;
  delete process.env.APP_ENV;
  delete process.env.SITE_INDEXING;
  Object.assign(process.env, env);
  return (await import(
    `../../src/config/publication.ts?copy=${copy++}`
  )) as typeof import("../../src/config/publication.ts");
}

const items = [{ id: 1 }, { id: 2, review: "Needs approval" }];

test("a host with no settings publishes approved content only", async () => {
  const site = await load({});
  assert.deepEqual(site.published(items), [{ id: 1 }]);
  assert.equal(site.allowIndexing, false);
});

test("drafts appear only when asked for by exact value", async () => {
  for (const value of ["1", "yes", "TRUE", ""]) {
    const site = await load({ SHOW_REVIEW_CONTENT: value });
    assert.equal(site.showReviewContent, false, value);
  }
  const site = await load({ SHOW_REVIEW_CONTENT: "true", APP_ENV: "staging" });
  assert.equal(site.published(items).length, 2);
});

test("production never shows drafts, whatever else is set", async () => {
  const site = await load({
    APP_ENV: "production",
    SHOW_REVIEW_CONTENT: "true",
    SITE_INDEXING: "allow",
  });
  assert.equal(site.published(items).length, 1);
  assert.equal(site.allowIndexing, true);
});
