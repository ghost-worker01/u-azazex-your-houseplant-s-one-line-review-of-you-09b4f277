// u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277
// make.fun entry (program/v1, Node 22).
// The program writes one houseplant's performance review of its
// caretaker to /output/entry.txt
// (gate: UTF-8 text, at most 199 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale (Elite v3.3.0 + top-3 champion analysis, 6 Dec):
// the lufiaq formula — first-person scene + 3 beats (scene, escalation,
// kicker) + one specific detail + a deadpan kicker with no explanation.
// Beat 1 (scene): the weekly watering ritual, Sundays. Beat 2
// (escalation): forgotten by Tuesday, and moved away from the promised
// window — honest about watering, light and neglect, the three things
// the brief weighs. Beat 3 (kicker, last clause): the plant has been
// holding its breath since March and the succulent next door is hiring
// — a quitting threat, the same family as the Houseplant (drama queen)
// rank-1 kicker ("One glass and I'll say you're visiting", 782.729),
// but a different execution: the reviewer becomes the one leaving.
// Kicker test (Pola 2): delete the last clause and the line is only
// a complaint; the clause carries the joke and reframes the review
// into a resignation. 174 characters, inside the 80-200 target band.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "He waters me on Sundays, forgets me by Tuesday, and moves me away from the window he promised me. I've been holding my breath since March — the succulent next door is hiring.";

// The em dash in the kicker is one character (3 bytes UTF-8); the
// gate counts characters, so 174 characters / 176 bytes both pass.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
// Sanity check: the entry must stay inside the at-most-199-character gate.
const size = [...ENTRY].length;
if (size < 1 || size > 199) {
  throw new Error(`entry size ${size} characters is outside the 1-199 gate`);
}
