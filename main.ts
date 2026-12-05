// The World Today — 5 December 2026
// Entry for the make.fun bounty "news-image-20261205".
//
// The program copies the newspaper front page image (entry.png) that sits
// next to this script into the output directory as entry.png. It uses only
// the Node.js standard library, performs no network access, and is fully
// deterministic: every run produces byte-identical output.

import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE_FILE = "entry.png";

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  const source = join(scriptDir(), SOURCE_FILE);
  if (!existsSync(source)) {
    throw new Error(`Source image not found: ${source}`);
  }

  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });

  const destination = join(outDir, SOURCE_FILE);
  copyFileSync(source, destination);

  // Verify the copy is complete: same size as the source image.
  const sourceSize = statSync(source).size;
  const destSize = statSync(destination).size;
  if (sourceSize !== destSize) {
    throw new Error(
      `Copy incomplete: source is ${sourceSize} bytes, ` +
        `destination is ${destSize} bytes`
    );
  }

  console.log(`Wrote ${destination} (${destSize} bytes)`);
}

main();
