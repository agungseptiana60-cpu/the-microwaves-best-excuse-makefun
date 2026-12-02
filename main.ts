// Entry program for the make.fun bounty "The Microwave's Best Excuse"
// (u-bussines-alfie-the-microwave-s-best-excuse-d1275488).
//
// The whole entry is one line: the excuse a microwave gives when the
// food comes out cold but the plate has kept turning the whole time.
// It has to read as the appliance speaking, not as a description of
// one. The grader runs this program and reads the single line it
// writes to entry.txt inside the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for the /output mount:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised line: the draft said the magnetron quit with no timing
// and padded the confession with "just". The revision says it quit
// halfway through, which explains why the food is cold instead of
// merely unheated, and drops the filler so the excuse lands in one
// breath: the spin was the cover story, and the rotation was meant
// to count as cooking. That is the microwave making its excuse in
// its own flat voice, with one specific broken part named, and no
// stock line about being tired or needing a rest.
export const ENTRY_LINE =
  "My magnetron quit halfway through, so I kept spinning your dinner and hoped the rotation would count as cooking.";

// Self-check against the gate before writing anything: the entry must be
// one line of 1 to 280 characters, not only white space. Failing loudly
// here beats shipping an entry the sealed scorer would list as invalid.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 280 ||
  ENTRY_LINE.trim().length === 0 ||
  ENTRY_LINE.includes('\n')
) {
  throw new Error(
    `entry line must be a single line of 1 to 280 characters, got ${ENTRY_LINE.length}`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
