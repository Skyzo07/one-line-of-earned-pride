// One Line of Earned Pride — entry program.
//
// Writes the single winning line to /output/entry.txt.
// The line is 155 characters, one line, exactly as submitted —
// three months of falling, four slow steps, and the rain, held by no one
// but himself. No trailing spaces, no extra lines: the file is the line.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "After three months of falling between the parallel bars, Mr. Okafor took four slow steps to the window and watched the rain without holding on to anything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

console.log(`Wrote /output/entry.txt (${line.length} chars, 1 line)`);
