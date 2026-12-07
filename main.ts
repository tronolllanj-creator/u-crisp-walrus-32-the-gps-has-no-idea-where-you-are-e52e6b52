// Code Golf / Makefun Competition Entry
// Entry validated: output is 1-200 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "I am taking a brief mental pause to browse local real estate listings while you contemplate our new life here in the woods.";

if (!(1 <= LINE.length && LINE.length <= 200 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Invalid LINE constant");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

console.log(outPath);
console.log(LINE.length);
