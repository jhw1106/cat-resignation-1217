// The Cat's One-Line Resignation Letter
// A house cat formally resigns from living with its human, in one line,
// written to /output/entry.txt for the pairwise judge.
// Gate: UTF-8 text of 1-200 characters; the task caps the line at 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

// The grievances are pure cat: a food bowl moved six inches, a dog hired
// without consultation, and the 6 a.m. yowling still expected on schedule.
const letter =
  "Dear Management, I resign: you moved my food bowl six inches, hired a dog without consulting me, and expect 6 a.m. yowling. — Chairman Meow";

const words = letter.trim().split(/\s+/).length;
if (letter.trim().length < 1 || letter.length > 200 || words > 25) {
  throw new Error(`letter is ${letter.length} chars / ${words} words; needs 1-200 chars and at most 25 words`);
}

// Left on the kitchen counter, exactly as the Chairman dictated it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", letter + "\n", "utf8");
console.log(letter);
console.log(`(${letter.length}/200 chars, ${words}/25 words)`);
