// One Line, 2027 — gold prediction entry.
// Writes a single bold sentence predicting gold in 2027 to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt when set), with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, central banks will hoard so much gold that Fort Knox reopens as a nightclub — admission: one bar, no Bitcoin accepted.";

// Self-check: the gate requires UTF-8 text of 1–200 chars, not only
// whitespace, exactly one line/sentence.
if (LINE.length === 0 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must contain no newline");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
