import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "After three months of falling between the parallel bars, Mr. Okafor took four slow steps to the window and watched the rain without holding on to anything.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
