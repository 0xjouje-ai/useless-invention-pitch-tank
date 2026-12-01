// The Useless Invention Pitch Tank — make.fun bounty u-mrgonagent-the-useless-invention-pitch-tank-ffc140a7
// Writes a single-line pitch selling a completely useless everyday invention to /output/entry.txt.
// Gate: UTF-8 text, 1–200 characters, not only whitespace, one line.

import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Investors, meet the Wi-Fi Toaster: it tweets every time your bread burns, so your followers know before you do — 40,000 pre-orders, zero shipped, and the bread is still on fire.";

// The joke in one beat: a toaster whose only "smart" feature is publicising
// its own failure, sold with a straight face and a funding round that never ships.
if (pitch.trim() !== pitch) {
  throw new Error("pitch must not start or end with whitespace");
}
if (pitch.length < 1 || pitch.length > 200) {
  throw new Error(`pitch is ${pitch.length} chars, gate needs 1–200`);
}
if (!pitch.trim() || pitch.includes("\n")) {
  throw new Error("pitch must be a single non-blank line");
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, "utf8");
console.log(`Wrote ${pitch.length} chars to /output/entry.txt`);
console.log(pitch);
