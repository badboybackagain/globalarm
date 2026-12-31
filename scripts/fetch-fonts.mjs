// Downloads the official Satoshi variable fonts from Fontshare.
//
// The ITF Free Font License allows self-hosting on our own site but forbids
// distributing the files through a repository, so they are git-ignored and
// fetched here instead. Runs before `dev` and `build`; does nothing when the
// verified files are already present.
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { inflateRawSync } from "node:zlib";

const SOURCE = "https://api.fontshare.com/v2/fonts/download/satoshi";
const TARGET = path.join(import.meta.dirname, "../src/assets/fonts/satoshi");
const FONTS = {
  "Satoshi-Variable.woff2":
    "e739aff9b4d02c264341d6d4872edcda28e79373aeda936f659566a1cd3eb47f",
  "Satoshi-VariableItalic.woff2":
    "e7b4e0ec5fbb156df444371d62c3506fe6256db6ffb55c4982dddbb44e2de351",
};

const sha256 = (data) => createHash("sha256").update(data).digest("hex");

async function isInstalled([name, hash]) {
  try {
    return sha256(await readFile(path.join(TARGET, name))) === hash;
  } catch {
    return false;
  }
}

/** Reads one file out of a zip archive using its central directory. */
function unzipFile(zip, fileName) {
  const end = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (end < 0) throw new Error("The download is not a zip archive.");
  let at = zip.readUInt32LE(end + 16);
  for (let left = zip.readUInt16LE(end + 10); left > 0; left--) {
    const nameLength = zip.readUInt16LE(at + 28);
    const name = zip.toString("utf8", at + 46, at + 46 + nameLength);
    if (path.posix.basename(name) === fileName) {
      const local = zip.readUInt32LE(at + 42);
      const start =
        local +
        30 +
        zip.readUInt16LE(local + 26) +
        zip.readUInt16LE(local + 28);
      const data = zip.subarray(start, start + zip.readUInt32LE(at + 20));
      return zip.readUInt16LE(at + 10) === 0 ? data : inflateRawSync(data);
    }
    at +=
      46 + nameLength + zip.readUInt16LE(at + 30) + zip.readUInt16LE(at + 32);
  }
  throw new Error(`${fileName} is missing from the Fontshare archive.`);
}

async function main() {
  const installed = await Promise.all(Object.entries(FONTS).map(isInstalled));
  if (installed.every(Boolean)) return;

  console.log("Downloading Satoshi from Fontshare...");
  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`Fontshare returned ${response.status}.`);
  const zip = Buffer.from(await response.arrayBuffer());

  // Verify everything before writing anything.
  const files = Object.entries(FONTS).map(([name, hash]) => {
    const data = unzipFile(zip, name);
    if (sha256(data) !== hash) {
      throw new Error(
        `${name} does not match the pinned checksum. Fontshare may have released a new version: review it, then update scripts/fetch-fonts.mjs.`,
      );
    }
    return [name, data];
  });
  await mkdir(TARGET, { recursive: true });
  for (const [name, data] of files) {
    await writeFile(path.join(TARGET, name), data);
  }
  console.log("Satoshi installed.");
}

main().catch((error) => {
  console.error(
    `Could not install Satoshi: ${error.message}\nDownload it from https://www.fontshare.com/fonts/satoshi and copy ${Object.keys(FONTS).join(" and ")} into src/assets/fonts/satoshi/.`,
  );
  process.exitCode = 1;
});
