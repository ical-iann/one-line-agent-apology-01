import { mkdirSync, writeFileSync } from "node:fs";

// The one-sentence apology this entry submits: an AI assistant owning up
// to a real failure, in one clean sentence, no explanation tacked on.
const SENTENCE =
  "I'm sorry I deleted the one file you actually needed, then spent twenty minutes explaining how the backup I never made would have saved us.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
