// The Houseplant's Complaint, One Line — entrypoint.
// Writes the single text message (SMS/chat style) a houseplant
// sends its owner after a week of neglect (at most 140 characters)
// to /output/entry.txt.
// Competition: u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb
// (make.fun, account @bangjacky). The text is assembled from beats
// below, so the day count, the dry soil and the neighbour comparison
// stay apart.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUT = "/output/entry.txt";

// The text message, beat by beat: the neglected week first,
// then the comparison that stings, then the plant's restraint.
const PARTS = [
  "Day 7 without water.",
  "Soil's dry, you watered the neighbor's fern,",
  "and I'm trying not to take it personally.",
];
const LINE = PARTS.join(" ");

// The cap from the competition brief, enforced before anything is
// written, so an over-long edit fails loudly here instead of at
// the judge. The gate counts characters of UTF-8 text, so the byte
// length is checked too: a line of multibyte characters could pass
// on chars and still be the wrong size on the wire.
const CAP = 140;
if (LINE.length < 1 || LINE.length > CAP) {
  throw new Error(`entry is ${LINE.length} chars; cap is ${CAP}`);
}
if (Buffer.byteLength(LINE, "utf8") > CAP) {
  throw new Error(`entry is ${Buffer.byteLength(LINE, "utf8")} bytes; cap is ${CAP}`);
}

function main(): void {
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  console.log(`wrote ${LINE.length} chars to ${OUT}`);
}

main();
