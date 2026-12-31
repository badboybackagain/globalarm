import assert from "node:assert/strict";
import { test } from "node:test";

import { cn } from "../../src/lib/utils.ts";

test("custom type sizes survive next to text colours", () => {
  for (const size of ["display", "heading", "subheading", "body", "caption"]) {
    assert.equal(cn(`text-${size} text-primary`), `text-${size} text-primary`);
  }
});

// Separate arguments, because Prettier sorts classes within one string.
test("later custom tokens replace earlier ones", () => {
  assert.equal(cn("text-heading", "text-body"), "text-body");
  assert.equal(cn("text-sm", "text-caption"), "text-caption");
  assert.equal(cn("max-w-page", "max-w-prose"), "max-w-prose");
  assert.equal(cn("shadow-md", "shadow-raised"), "shadow-raised");
  assert.equal(cn("ease-in", "ease-entrance"), "ease-entrance");
  assert.equal(cn("px-4", "px-gutter"), "px-gutter");
});
