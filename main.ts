import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Spellcheck has underlined my surname in red for 11 years, and its only fix is \"Add to dictionary\", like I made my own name up.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
