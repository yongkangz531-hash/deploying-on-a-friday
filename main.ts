// One Line, Real Pain: Deploying on a Friday
//
// Most Friday-deploy jokes are warnings: don't do it, the pager will
// ring. I flipped it into a confession. The speaker deploys on
// Fridays on purpose, and the reason is pathetic in a recognisable
// way — the weekend had no plans worth protecting, just sleep.
// Production answering "bet" gives the system a personality and turns
// the deploy into a wager the speaker is about to lose. Two short
// clauses, setup then punch, well under the 140-character cap so the
// line reads like something posted in a chat, not composed for a
// contest. The pain is real but self-inflicted, which is funnier
// than bad luck.

const entry: string =
  "I deploy on Fridays because my weekend plans were just 'sleep' — and production said 'bet.'";

// Gate check before writing: one line, 1-140 characters, no breaks.
if (entry.length < 1 || entry.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${entry.length}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line with no line breaks.");
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length} characters)`);
