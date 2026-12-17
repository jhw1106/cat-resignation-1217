// The Cat's One-Line Resignation Letter
// Writes one formal line in which a house cat resigns from living with its human to /output/entry.txt for the judge to weigh.
// Gate: UTF-8 text, 1-200 characters, not only white space; task cap 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Dear Management, I resign: you moved my food bowl six inches, hired a dog without consulting me, and expect 6 a.m. yowling. \u2014 Chairman Meow";

// Refuse anything the gate or the word cap would reject, so the text lands exactly as written.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.trim().length < 1 || entry.length > 200 || wordCount > 25) {
  throw new Error(`entry is ${entry.length} chars / ${wordCount} words; gate needs 1-200 chars, at most 25 words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`(${entry.length}/200 chars, ${wordCount}/25 words)`);
