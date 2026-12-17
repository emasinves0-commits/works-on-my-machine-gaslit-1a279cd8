// Works on My Machine: The Funniest One-Line AI Excuse
// Writes the single-line entry to /output/entry.txt (gate: 1-280 chars).
// Node builtins only, so it runs identically under node and bun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  'My README just says "works on my machine" because that machine has been gaslit by 214 successful runs and now defends me in the comments.';
const MIN_CHARS = 1;
const MAX_CHARS = 280;
const OUTPUT_FILE = "entry.txt";

const chars = [...ENTRY].length;
if (chars < MIN_CHARS || chars > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(
    `entry gate failed: ${chars} chars (allowed ${MIN_CHARS}-${MAX_CHARS})`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, OUTPUT_FILE)}`);
