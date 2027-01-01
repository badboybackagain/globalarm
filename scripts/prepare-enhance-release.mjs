// First step of the Enhance build command. See
// docs/deployment/ENHANCE_DEPLOYMENT.md.
import os from "node:os";
import path from "node:path";

import { prepareRelease } from "./release-folder.mjs";

try {
  prepareRelease({
    root: path.join(import.meta.dirname, ".."),
    expectedHome: process.env.WEBSITE_HOME || os.homedir(),
    uid: process.getuid?.(),
  });
  console.log("Release prepared.");
} catch (error) {
  console.error(
    `Release not prepared: ${error instanceof Error ? error.message : "unknown error"}`,
  );
  process.exitCode = 1;
}
