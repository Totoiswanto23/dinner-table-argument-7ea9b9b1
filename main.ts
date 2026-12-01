// The Dinner Table Argument Line — make.fun entry.
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate: UTF-8 text, 1-180 characters, not only whitespace, single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Well-done steak isn't a preference, it's a confession that you don't trust the cow.";

function main(): void {
  // Validate the entry before writing: one line, 1-180 chars, no edge whitespace.
  if (ENTRY.length < 1 || ENTRY.length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${ENTRY.length}`);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (ENTRY.trim() !== ENTRY) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(ENTRY)) {
    throw new Error("entry must not contain control characters");
  }

  const outPath = process.env.MAKEFUN_OUTPUT_DIR
    ? join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt")
    : "/output/entry.txt";
  mkdirSync(join(outPath, ".."), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
}

main();
