// One Word Monday — make.fun entry (u-aldy998-one-word-monday-5ee29a92)
//
// The task: one word that sums up the entrant's Monday, written to
// /output/entry.txt. The chosen word is "reentry" — the weekend was free
// orbit, and Monday is coming back down through the atmosphere: gravity
// back on, heat, jolt. Nobody's first reach for Monday, yet the feeling
// lands at once.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const WORD = "reentry";

// The grader runs this with /output present; allow an override so the
// entry can be checked locally without touching the system root.
const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, WORD, "utf8");
console.log(`wrote "${WORD}" (${WORD.length} chars) to ${outPath}`);
