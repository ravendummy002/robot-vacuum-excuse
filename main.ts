// The Robot Vacuum's Funniest Excuse — one line in which the
// robot vacuum explains what happened to the sock. make.fun entry
// for u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2.
// Writes the excuse, one line, to /output/entry.txt.
//
// The excuse is funny because the vacuum does not deny the act,
// it reframes it: the sock was not eaten, it was relocated to a
// place of honour under the couch, where all great treasures
// live. The machine is a curator, not a thief.

import * as fs from "node:fs";

const excuse =
  "I did not eat your sock. I relocated it to its place of honour under the couch, where all great treasures live.";

const CEILING = 120;

function publish(text: string): void {
  const valid =
    text.length >= 1 && text.length <= CEILING && !text.includes("\n") && text.trim().length > 0;
  if (!valid) {
    throw new Error(`excuse must be one line of 1-${CEILING} characters; got ${text.length}`);
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

publish(excuse);
console.log(`wrote /output/entry.txt (${excuse.length} characters)`);
console.log(excuse);
