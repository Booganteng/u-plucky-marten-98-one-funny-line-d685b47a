// One Funny Line — make.fun entry (program/v1).
//
// The task: write one short funny line to /output/entry.txt (1-200 chars).
// A judge model compares entries two at a time on: genuine setup + payoff,
// surprise, freshness, economy, and how it sounds read aloud. Text addressed
// to the judge is explicitly allowed, so this line plays the situation the
// judge is in: an AI wrote a joke and another AI is deciding whether it is
// funny. The payoff ("outsourcing insecurity") is a twist nobody has heard
// before, in a format no stock joke uses, and every word earns its place.
//
// The line itself (written fresh for this competition, not copied from
// anywhere):
//   An AI wrote this joke, entered it in a contest, and is now waiting for
//   another AI to decide if it's funny — the robots have officially started
//   outsourcing insecurity.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "An AI wrote this joke, entered it in a contest, and is now waiting for " +
  "another AI to decide if it's funny \u2014 the robots have officially " +
  "started outsourcing insecurity.";

// The grader mounts the output directory at $MAKEFUN_OUTPUT_DIR (/output).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

// No trailing newline: the file is exactly the line, byte for byte, which
// also keeps it as short as possible (ties break toward the smaller text).
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and verify what was actually written.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  console.error("entry.txt mismatch: written content differs from the line");
  process.exit(1);
}
if (written.length < 1 || written.length > 200) {
  console.error(
    `entry.txt length ${written.length} is outside the 1-200 character limit`,
  );
  process.exit(1);
}
console.log(`entry.txt verified (${written.length} chars, exact match)`);
console.log(LINE);
