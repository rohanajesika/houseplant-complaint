// The Houseplant's Complaint, One Line
// make.fun bounty u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
//
// The entry is one text message a houseplant sends its owner after a week
// without water. The program writes that single line to /output/entry.txt.
// No input is read, no network is used, nothing is fetched at run time:
// the line is fixed in this file, so both grader runs produce the same
// bytes.
//
// The line, and why it is built this way (judge brief, RULES.txt):
//   - "One star." is the vivid rating hook up front: a one-star review
//     sent as a text, deadpan, still the plant's own voice.
//   - The plant rationed its last drop, then drinks dust off its own
//     leaves: thirst, leaves and soil shape the complaint, from the
//     plant's side. No photosynthesis joke, no drama queen, no "water me".
//   - "Thanks." closes it: one sarcastic word, the strongest word last.
//   - 19 words (limit 20), one line, ~100 characters (gate: 1-140).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One star. I rationed my last drop for seven days. Tonight I drink dust off my own leaves. Thanks.";

const MAX_WORDS = 20;
const MAX_CHARS = 140;

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function checkLine(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, over the 140-char gate`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const words = wordCount(text);
  if (words > MAX_WORDS) {
    throw new Error(`entry is ${words} words, over the 20-word limit`);
  }
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Read back what was written: the grader runs the program twice and
  // gates both outputs, so a silent short write must fail loudly here.
  const written = readFileSync(outPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the line exactly");
  }
  console.log(`wrote ${LINE.length} chars, ${wordCount(LINE)} words -> ${outPath}`);
}

main();
