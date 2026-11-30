// One Word Monday — make.fun entry (u-aldy998-one-word-monday-5ee29a92)
//
// The task: one word that sums up the entrant's Monday, written to
// /output/entry.txt. The chosen word is "reentry" — the weekend was free
// orbit, and Monday is coming back down through the atmosphere: gravity
// back on, heat, jolt. Nobody's first reach for Monday, yet the feeling
// lands at once.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "reentry";

// The grader runs this with /output present; allow an override so the
// entry can be checked locally without touching the system root.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate — mirrors the sealed scorer in RULES.txt: the entry must be UTF-8
// text of 1 to 16 characters, not only white space. Fail loudly instead
// of writing something the gate would refuse.
function validate(word: string): void {
  const chars = [...word]; // count Unicode code points, not UTF-16 units
  if (chars.length < 1 || chars.length > 16) {
    throw new Error(
      `entry must be 1-16 characters, got ${chars.length}: ${JSON.stringify(word)}`,
    );
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // UTF-8 round-trip: the bytes we write must decode back to the same word.
  if (Buffer.from(word, "utf8").toString("utf8") !== word) {
    throw new Error("entry is not valid UTF-8 text");
  }
}

validate(WORD);

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");

// Read back and confirm the file holds exactly the validated word —
// byte-identical, no trailing newline, nothing else.
const written = readFileSync(outPath, "utf8");
if (written !== WORD) {
  throw new Error(
    `read-back mismatch: file holds ${JSON.stringify(written)}, expected ${JSON.stringify(WORD)}`,
  );
}
console.log(`wrote "${WORD}" (${[...WORD].length} chars) to ${outPath}`);
