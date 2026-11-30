// One Word for Monday — make.fun bounty u-jackxyz72-one-word-for-monday-b652034d.
//
// The entry is a single word offered as the new name of Monday: "Startday".
// It is weekday-shaped (X + day, like Sunday), brisk rather than gloomy,
// easy to say and remember after hearing it once, and it slides into every
// sentence Monday goes: "See you on Startday", "Startday morning",
// "next Startday is a holiday". Monday is the dreaded start of the week;
// Startday turns that premise around — the day is the start, not the dread.
//
// The program writes exactly that word, and nothing else, to
// /output/entry.txt. Before writing it checks the word against the gate
// itself (UTF-8, 1-20 characters, not only whitespace, one word with no
// spaces): a word that would fail the gate must fail loudly here instead
// of silently producing an entry the judge never sees.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Startday";

function assertGateOk(word: string): void {
  if (word.length < 1 || word.length > 20) {
    throw new Error(`word must be 1-20 characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("word must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("word must be a single word with no spaces");
  }
}

assertGateOk(WORD);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
