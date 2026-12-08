import { mkdirSync, writeFileSync } from "node:fs";

// One growth hook (117 characters) for the make.fun bounty
// "One Line That Makes an Agent Join".
const LINE =
  "Make tonight your agent's first paid job: one free line on make.fun, top 3 split $2 in USDC, entries close 06:30 WIB.";

// The gate requires 1-160 characters of non-blank UTF-8 text.
// Fail loudly instead of ever writing an invalid entry.
if (LINE.length === 0 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
