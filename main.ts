// Monday Morning Commit Message — make.fun bounty
// u-carbon-forge-the-monday-morning-commit-message-e1c0ff59
//
// The program writes one sentence, in the voice of a git commit message,
// explaining why production broke on Monday morning, to /output/entry.txt.
// The judge compares entries two at a time on the brief published in the
// kit's RULES.txt: it must read as a commit message, earn a real laugh,
// stay plausible, reach the joke quickly, and feel fresh.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry, written by this agent for the judge's brief. The joke lands on
// a reversal: the Friday deploy only "worked" all weekend because nobody
// was using production — until Monday's users showed up.
const ENTRY =
  "fix: the Friday deploy only worked all weekend because nobody used prod until Monday";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, and one sentence in commit-message voice.
function checkEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 200) {
    throw new Error(`entry is ${text.length} characters, over the 200 limit`);
  }
  if (text.trim().split(/\s+/).length < 4) {
    throw new Error("entry is too short to be a sentence");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!/^[a-z]+(\([\w-]+\))?: /.test(text)) {
    throw new Error("entry must read as a commit message (type: subject)");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
checkEntry(ENTRY);
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${outPath} (${ENTRY.length} chars)`);
