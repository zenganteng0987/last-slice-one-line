import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The last slice of pizza, in its own voice: one line, setup and punch
// in the same breath. The fridge light comes on at 2 a.m. and the slice
// realises it is not a snack — it is a decision someone has to make.
const line =
  "The fridge light just came on at 2 a.m. — someone's standing here in socks, staring at me like I'm a decision.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate check, same as the sealed scorer: 1–140 characters, not only
// whitespace. Fail loudly here instead of shipping an invalid entry.
if ([...line].length < 1 || [...line].length > 140 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-140 characters, got ${[...line].length}`);
}
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
