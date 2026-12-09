import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mechanism: the labour-saving device inverts into a dependent — buying
// a robot vacuum to avoid vacuuming ends with a Sunday spent rescuing
// it from under the couch, again.
const entry =
  "I bought a robot vacuum to avoid vacuuming, then spent Sunday rescuing it from under the couch like it was my dependent.";

const maxCharacters = 200;
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > maxCharacters) {
  throw new Error(`Entry must be 1-${maxCharacters} characters, got ${characterCount}.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);
console.log(`Wrote ${characterCount} characters to ${outputPath}: ${entry}`);
