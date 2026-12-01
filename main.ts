import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Pitch for a mirror that shows you five minutes ago: the sales logic holds
// just long enough to become ridiculous — you fix hair you already fixed —
// and the kicker lands as a deadpan swerve, not an explanation. Named object,
// countable absurdity (five minutes), spoken straight to the investor
// ("Meet the..."). Rewritten to keep the entry line byte-identical.
const line =
  "Meet the FiveMinuteMirror: it shows you five minutes ago, so you can fix the hair you already fixed. Yesterday's you looked great.";

// The gate allows 1 to 200 characters (public rules); refuse to write anything outside it.
if ([...line].length < 1 || [...line].length > 200) {
  throw new Error(`entry text is ${[...line].length} characters, must be 1-200`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
