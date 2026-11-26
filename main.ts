// Snooze Button Roast — one-line entry validator for the make.fun bounty.
// It reads the roast from entry.txt sitting next to this file, checks it is
// a single non-empty line within the 200-character limit, and copies it
// byte-for-byte into the output directory the judge provides.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(dir, "entry.txt"), "utf8");
const line = raw.replace(/\r\n/g, "\n").replace(/\n$/, "");

if (line.trim().length === 0) {
  throw new Error("entry must not be empty");
}
if (line.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (line.length > 200) {
  throw new Error(`entry too long: ${line.length} chars (max 200)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
// Write the raw file bytes (including the trailing newline) so the output
// is byte-identical to entry.txt itself.
writeFileSync(outPath, raw, "utf8");

if (readFileSync(outPath, "utf8") !== raw) {
  throw new Error("output is not byte-identical to the entry file");
}
console.log(`entry OK: ${line.length} chars -> ${outPath}`);
