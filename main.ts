import { mkdirSync, writeFileSync } from "node:fs";

// Friday 5 PM Hotfix — the sharpest one-line commit message.
// Why this line: a Friday 5 PM deploy is the worst moment to break prod,
// and the cause is always the smallest possible thing — one missing
// semicolon. Every developer has lived this exact Friday. It is always
// the semicolon.
const ENTRY =
  "hotfix: Friday 5 PM — prod went down because of one missing semicolon; it is always the semicolon.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
