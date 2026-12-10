// Entry: the 3 AM joke error that fired in production — and was right.
// (Revision note: header comment only; entry text and behaviour unchanged.)
import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence dev horror story: the production-only bug that taunts its author.
const horrorStory =
  "At 3 AM the error I wrote as a joke \u2014 \u2018this should never happen\u2019 \u2014 fired in production, and it was right: it never happened again, because there was nothing left to break.";

const outputDir = "/output";
const outputPath = `${outputDir}/entry.txt`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, horrorStory, "utf8");
