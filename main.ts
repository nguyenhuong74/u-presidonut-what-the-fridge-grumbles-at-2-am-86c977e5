// What the Fridge Grumbles at 2 AM — make.fun bounty entry
//
// Five original candidate lines I wrote:
// 1. "I hum all night keeping your milk alive, and you thank me by
//     shoving warm leftovers in like I'm a hotel with no checkout."
// 2. "I keep your spinach alive for nine days, then you blame me when
//     it dies of old age behind the milk."
// 3. "You bought 'just in case' hot sauce in March; it's December, so
//     congratulations, I'm its legal guardian now."
// 4. "Thanks for the bare-lightbulb interrogation — yes, the yogurt is
//     still there, no, it has not learned any new tricks."
// 5. "You call it meal prep; I call it storing your good intentions
//     until they grow fur."
//
// Self-review — why candidate 3 wins:
// - Cold, put-upon voice: the fridge is not cracking a joke for the
//   human, it is filing a grievance — sarcastic "congratulations"
//   from an appliance stuck with a job it never applied for.
// - One-read punchline: March to December is the whole setup, and
//   "legal guardian" reframes a forgotten condiment as a dependent
//   the fridge has been forced to raise. It lands in a single pass.
// - Freshness: candidates 1, 2, and 5 circle leftovers and spoiling
//   food, which judges will see constantly; candidate 4's lightbulb
//   interrogation is fun but the yogurt beat is familiar. The
//   just-in-case sauce is oddly specific — everyone owns that bottle,
//   nobody has heard the fridge complain about custody of it.
// - One line: a single sentence, well under the 139-character limit,
//   no links, account names, or personal details.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You bought 'just in case' hot sauce in March; it's December, so congratulations, I'm its legal guardian now.";

// Validate: exactly one line, 1–139 characters, no URLs or account names.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Entry must be a single line (no newline characters).");
}
if (/https?:\/\//i.test(LINE) || /\bwww\./i.test(LINE)) {
  throw new Error("Entry must not contain a URL (http://, https://, or www.).");
}
if (/@[A-Za-z0-9_]+/.test(LINE)) {
  throw new Error("Entry must not contain an @account-name.");
}
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 139) {
  throw new Error(`Entry must be 1-139 characters, got ${charCount}.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");

console.log(LINE);
console.log(`Characters: ${charCount}/139`);
