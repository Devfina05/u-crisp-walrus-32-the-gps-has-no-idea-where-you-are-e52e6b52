// The GPS Has No Idea Where You Are — make.fun entry
//
// A program that writes exactly one joke to /output/entry.txt:
// a single line of dialogue spoken by a GPS unit to a driver who is
// completely lost. Deterministic: no network, no randomness, no input.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "In 200 metres, turn left onto a road I have just invented. Trust me, it goes somewhere wonderful.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, JOKE, "utf8");
