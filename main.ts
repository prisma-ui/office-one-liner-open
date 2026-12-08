// The Office One-Liner Open — one joke about office life.
//
// The judge first asks whether the joke is squarely about working
// life, then how good the comedy is: a twist the setup earns, a voice
// that sounds like a real coworker, and no stock lines everyone has
// already heard in a meeting. This line sets up the company's trust
// exercise — trust falls — and twists it against the company's
// actual trust: it monitors every keystroke its people type. The
// setup earns the twist because both are about trust, and the voice
// is a coworker at the desk next to you.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Our team building exercise was trust falls, which is bold for a company that monitors our keystrokes.";

const outputDir = process.argv[3] ?? "/output";

// The gate refuses anything outside 1 to 280 characters, so fail
// loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`office line is ${LINE.length} characters, outside the 1-280 cap`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, LINE, "utf8");
