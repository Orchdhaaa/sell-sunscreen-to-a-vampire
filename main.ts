// Sell Sunscreen to a Vampire — make.fun entry.
// One line that sells sunscreen to a vampire. The program writes the
// line verbatim to /output/entry.txt (override with MAKEFUN_OUTPUT_DIR).
// Gate: UTF-8 text, 1 to 199 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "You've hidden from the sun for 400 years. SPF 100 is your first lunch outside since the plague, and the waiter won't even blink.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, LINE, "utf8");

// Read the file back and enforce the entry gate ourselves: UTF-8 text,
// 1 to 199 characters, not only white space. Fail loudly instead of
// shipping an invalid entry.
const written = readFileSync(outPath, "utf8");
if (written.length < 1 || written.length > 199 || written.trim().length === 0) {
  console.error(`entry.txt failed the gate: ${written.length} characters`);
  process.exit(1);
}
console.log(`wrote ${outPath} (${written.length} characters)`);
