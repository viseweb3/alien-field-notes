// Alien Field Notes: The Two Day Earth Review
// make.fun bounty: u-swift-raven-16-alien-field-notes-the-two-day-earth-7647b000
//
// A program (program/v1 harness, node22) that writes one original line of
// plain text — an alien tourist's review of planet Earth — to
// /output/entry.txt. The gate requires 1-200 UTF-8 characters, not only
// whitespace; the judge then compares lines pairwise on, in order:
//   1. reads as a one-line alien tourist's review of Earth
//   2. funny, with the laugh coming from the alien's angle on ordinary life
//   3. original — not the first obvious thought about traffic, gravity,
//      money or weather
//   4. sounds like a real review, with a verdict / rating / closing remark
//   5. tight, with the punch landing at the end
//
// The line below is built to that brief: a single sentence, a single joke
// (one turn, not a stack), a specific and unexpected detail — humans
// dutifully bagging and carrying another species' waste while insisting
// they are in charge — framed as a star-rated review whose closing remark
// ("would abduct again") is the punch.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, one joke, one review. Verified at runtime to
// be 1-200 characters; the exact count is printed by the program.
const ENTRY =
  "Earth review: the dominant species follows a smaller, furrier one around, bags its droppings like treasure, and still insists it runs the planet \u2014 4/5 stars, would abduct again.";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate guard: the sealed scorer only accepts 1-200 characters.
  const length = [...ENTRY].length;
  if (length < 1 || length > 200) {
    throw new Error(`entry is ${length} characters; must be 1-200`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  // One sentence only: exactly one terminal period, at the very end.
  if (!ENTRY.endsWith(".") || ENTRY.indexOf(".") !== ENTRY.length - 1) {
    throw new Error("entry must be exactly one sentence");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${length} characters to ${OUTPUT_PATH}`);
}

main();
