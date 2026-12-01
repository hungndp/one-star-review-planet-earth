// One-Star Reviews of Planet Earth — entrypoint.
// Writes the review line to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides
// the output directory for local runs). Node stdlib only, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One mechanism, one concrete detail, twist word last, then stop.
const SETUP =
  "Cross one invisible line and it's suddenly yesterday. The planet can't even agree what day it is.";
const PUNCH = "Broken.";
const REVIEW = `${SETUP} ${PUNCH}`;

const OUTPUT_FILE = "entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 159;

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// The sealed gate: 1-159 characters, not only white space. Fail loudly
// here instead of shipping an entry the gate would refuse.
function checkGate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `review is ${text.length} chars, outside the gate of ${MIN_CHARS}-${MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("review is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("review must be a single line");
  }
}

function main(): void {
  checkGate(REVIEW);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, OUTPUT_FILE);
  writeFileSync(target, REVIEW, "utf8");
  // Read back and confirm the file is byte-identical to the review.
  const written = readFileSync(target, "utf8");
  if (written !== REVIEW) {
    throw new Error("read-back mismatch: entry.txt differs from the review");
  }
}

main();
