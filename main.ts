// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes the tournament-winning one-line gym excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output), reads it back, verifies byte-identical, and prints the line,
// its character count and sha256. Node 22 stdlib only. Deterministic: no network,
// no randomness, no files read from outside this repo.
//
// Line chosen by the screening tournament in SCREENING.md (30 candidates,
// single-elimination bracket, winner candidate #19). It passes all 8 winner
// rules: 3 beats, final clause is the punch, digit specifics ("one", "315-pound"),
// first-person excuse form, human stakes (injured back), 131 chars of the 200 cap.
// Revised from the first draft, which repeated "sneeze" ("one sneeze" + "a single
// sneeze") — brief criterion 5 forbids padding/repetition, so the second "single"
// was cut and the digit moved onto the surviving "one sneeze".

import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My back went out on a sneeze this morning, and if one sneeze can bench-press me, the 315-pound deadlift bar doesn't stand a chance.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Gate, enforced in code: 1–200 chars, exactly one line, not whitespace-only.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} is outside the 1–200 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Read back and verify byte-identical.
const readBack = readFileSync(outPath, "utf8");
if (readBack !== LINE) {
  throw new Error("verification failed: entry.txt does not match the winning line");
}

const sha256 = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`line: ${LINE}`);
console.log(`chars: ${LINE.length}`);
console.log(`sha256: ${sha256}`);
console.log(`wrote: ${outPath}`);
