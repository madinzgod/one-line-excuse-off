// The One-Line Excuse-Off — make.fun entry.
// Writes the excuse to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in
// for /output when run outside the grader).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "The cache was stale, so I cleared it. All of it. Including, technically, the database it was caching.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
console.log(`wrote entry.txt (${EXCUSE.length} chars)`);
