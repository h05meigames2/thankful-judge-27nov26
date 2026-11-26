// thankful-judge-27nov26 — main.ts
// Node 22+, zero dependencies, no network, deterministic.
// Writes exactly one original thank-you sentence to /output/entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Thank you for reading every entry with such care and judging it fairly, because the quiet hours you spend weighing each one honestly are what make this contest worth entering.";

const outDir = join(process.cwd(), "output");
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE + "\n", "utf8");
chmodSync(outFile, 0o644);

console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
console.log("One sentence, written with gratitude for the judge's careful work.");
