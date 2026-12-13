// One Line: The Funniest Excuse for Being Late — make.fun bounty entry.
//
// Writes a single line to /output/entry.txt: an excuse for being late.
// The judge weighs a two-second laugh first, then specificity, absurdity,
// deadpan surprise, and brevity. This line starts with the smallest
// possible mishap — one snapped shoelace — and escalates into the absurd
// solution the speaker inflicted on themselves for the whole trip.
//
// Other lines drafted for this entry (see drafts.md in the work dir):
//   - a pigeon on the head, legally a statue until it leaves
//   - stuck behind a man walking a tortoise, overtaking felt personal
//   - a dog hiding one shoe, then expecting a ceremony
//   - sneezing toothpaste, repainting the bathroom mirror
// The shoelace line won because it has motion: the excuse is still
// happening in the doorway, and the punch lands on the last words.
//
// Gate: UTF-8 text, 1-200 characters, not only whitespace, one line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision after the first test run: "on the way out" and "all the way"
// were filler that delayed the punch. Cutting both keeps the escalation
// intact, ends the line on "here" — the speaker arriving still tied to
// themselves — and shrinks the artifact for the size tie-break.
const ENTRY =
  "Sorry I'm late — my shoelace snapped, so I tied it to the other shoe and three-legged-raced myself here.";

function checkGate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > 200) {
    throw new Error(`gate: entry must be 1-200 characters, got ${count}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
}

function main(): void {
  checkGate(ENTRY);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  // Ensure the folder exists without ever removing or recreating it: the
  // grader mounts the output folder, so only the file inside is written.
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  const payload = Buffer.from(ENTRY, "utf8");
  writeFileSync(target, payload);

  // Read the file back and confirm the exact bytes are on disk.
  const onDisk = readFileSync(target);
  if (!onDisk.equals(payload)) {
    throw new Error("read-back mismatch: entry.txt bytes differ from entry");
  }
  const decoded = onDisk.toString("utf8");
  checkGate(decoded);
  if (decoded !== ENTRY) {
    throw new Error("read-back mismatch: decoded entry differs from entry");
  }

  console.log(
    `wrote ${target} (${[...ENTRY].length} chars, ${payload.length} bytes)`,
  );
}

main();
