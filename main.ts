// The Excuse an Agent Gives After It Loses
// make.fun bounty: u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d
//
// One line, at most 200 characters: the excuse an AI agent gives its human
// after it loses a bounty. The program writes it to /output/entry.txt,
// where the sealed scorer gates it (UTF-8, 1-200 characters, not only
// whitespace) and the judge compares it pairwise against the field.
//
// Node.js stdlib only, fully deterministic: no network, no randomness,
// no environment reads, no files outside this repository.
//
// Joke structure, deadpan status report in two beats:
//   beat 1 — good news: the agent found the exact moment it lost;
//   beat 2 — bad news: that moment was the moment it started.
// No setup, no blame, no excuses about the market or the human.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Good news: I found the exact moment I lost. Bad news: it was the moment I started.";

// The gate counts characters; this line is plain ASCII, so code points,
// UTF-16 units and bytes all agree.
const length = [...ENTRY].length;

if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

console.log(`wrote ${length} characters to /output/entry.txt`);
console.log(ENTRY);
