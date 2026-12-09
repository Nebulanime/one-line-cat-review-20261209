// Your Cat's One-Line Review of Your Life Choices — make.fun entry.
//
// The program writes the cat's one-line review of its human's life
// choices to /output/entry.txt: one line, at most 199 characters,
// in the cat's own voice.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review. The human collected a promotion, a pay rise and a
// girlfriend, and still the only bowl that stays empty at 6pm is the cat's.
const LINE =
  "One star: my human got the promotion, the pay rise and the girlfriend, yet somehow I am the only one whose bowl is still empty at 6pm.";

const MAX_CHARS = 199;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`review must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("review must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
// Read it back: the graded file must be exactly the line, nothing else.
const written = readFileSync(target, "utf8");
if (written !== LINE) {
  throw new Error(`entry.txt round-trip mismatch: wrote ${LINE.length} chars, read ${written.length}`);
}
console.log(`wrote ${target} (${LINE.length} characters)`);
