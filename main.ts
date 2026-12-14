// The Funniest One-Line Excuse for Being Late
// Gate: UTF-8 text, 1-140 characters, not only white space.
// Judge: a real sendable excuse, funny on first read, believable,
// a specific voice, readable at a glance in a single line.
//
// Candidates considered (drafting notes):
// 1. "Sorry, my neighbour's kid locked my car keys in his toy safe and demanded snacks as ransom."
//    Funny, but a boss might not quite believe the negotiation.
// 2. "Sorry, my cat sat on my clean shirt and I had to choose between lint and smelling like a kennel."
//    Warm, but cats on shirts is a well-worn template.
// 3. "Sorry, the bus driver stopped so an old lady could finish her story and none of us interrupted."
//    Sweet, yet the lateness feels borrowed rather than mine.
// 4. "Sorry, I am stuck behind a man moving a sofa through a doorway that is clearly winning."
//    Strong image, though it says nothing about who I am.
// 5. "Sorry, my alarm went off, I silenced it with great confidence, and joined the sequel dream."
//    Honest and dry, but it admits I simply overslept.
// 6. "Sorry, I left on time, then realised my wallet was still enjoying its morning at home."
//    Neat turn, a little too polished to sound sent in a hurry.
// 7. "Sorry, a duck family crossed in single file and traffic politely buried my schedule."
//    Charming, but ducks crossing roads is familiar territory.
// 8. Chosen below: a toddler, a fridge, and one cold shoe. It is
//    specific enough to belong to one household, believable to
//    anyone who has met a toddler, and the cold shoe is the payoff
//    a reader gets in the same breath as the excuse itself.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// Revision after the first run: contractions make it sound like a
// text actually sent while hurrying, and "very cold" sharpens the
// payoff without adding a clause the reader has to unpack.
const LINE =
  "Sorry, my toddler hid one shoe in the fridge, so I'm on my way now in one warm shoe and one very cold one.";

function validate(line: string): void {
  // Count code points, as the gate counts characters, not UTF-16 units.
  const chars = [...line].length;
  if (line.trim().length === 0) throw new Error("line is only white space");
  if (chars < 1 || chars > 140)
    throw new Error(`line must be 1-140 characters, got ${chars}`);
  if (line !== line.trim()) throw new Error("line must not pad with spaces");
  if (/[\r\n]/.test(line)) throw new Error("line must be a single line");
}

validate(LINE);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE) throw new Error("read-back does not match written line");
console.log(`wrote ${[...readBack].length} chars to ${outputPath}: ${readBack}`);
