import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Read as text: Node cannot import the image files these modules point to.
const read = (path: string) => readFileSync(path, "utf8");
const keysIn = (path: string) =>
  [...read(path).matchAll(/^\s+photo: "(\w+)"/gm)].map((match) => match[1]);

const serviceKeys = readdirSync("src/content/services").flatMap((file) =>
  keysIn(`src/content/services/${file}`),
);
const industryKeys = keysIn("src/content/sectors.ts");

test("every photograph is WebP, and every file is used", () => {
  const files = readdirSync("src/assets/photos", {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      `${entry.parentPath}/${entry.name}`.replaceAll("\\", "/").slice(4),
    );
  const code =
    read("src/content/photos.ts") + read("src/components/ui/portrait.tsx");
  assert.ok(files.length > 0);
  for (const file of files) {
    assert.match(file, /\.webp$/);
    assert.ok(code.includes(`@/${file}`), `${file} is not used`);
  }
});

test("each service has its own photograph, never one from an industry", () => {
  assert.equal(serviceKeys.length, 15);
  assert.equal(new Set(serviceKeys).size, 15);
  assert.equal(new Set(industryKeys).size, 5);
  assert.deepEqual(
    serviceKeys.filter((key) => industryKeys.includes(key)),
    [],
  );
});
