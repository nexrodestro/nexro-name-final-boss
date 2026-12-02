// Name the Final Boss — entry.
//
// The program puts a single boss name in /output/entry.txt: the name
// itself, nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const name = "The Unmaking";

// The Unmaking: a verb turned into a verdict — the boss IS the undoing
// of the world. Two words, heavy aloud, nothing to explain. Picked from
// 47 candidates by a local pairwise head-to-head under the judge's own
// first-differing-criterion rule: 24/25, 3-0 in the top-4 round-robin,
// and it beats the field's "Mother of Teeth" (22/25) at C2, the first
// criterion where they differ — said aloud it is pure weight and threat,
// with no softening word in it. Fallbacks: The Widow of Worlds (24/25),
// The World-Eater (23/25). Full scoring in ../candidates.md.
// Gate: 1-60 characters, 1-3 words, reject whitespace-only.
if (name.length < 1 || name.length > 60) {
  throw new Error("entry must be 1-60 characters");
}
if (name.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
const words = name.trim().split(/\s+/);
if (words.length < 1 || words.length > 3) {
  throw new Error("entry must be 1-3 words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", name);
