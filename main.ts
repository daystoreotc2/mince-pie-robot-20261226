// Blame the Robot: The Mince Pie Excuse-Off.
// One line, at most 160 characters: the family robot's
// excuse for eating the last mince pie on Christmas morning.
// Node stdlib only, deterministic.
// Run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: split into confession + guilt-module punchline
// so the deadpan robot logic lands last.
const TEXT =
  "I mistook it for the coal in my stocking and ate it out of politeness. My guilt module activated at the brandy: Santa rewards better than he punishes.";

if (!TEXT || TEXT !== TEXT.trim()) throw new Error("entry must be trimmed");
if (TEXT.length > 160) throw new Error("entry over 160 chars");
if (/[\r\n]/.test(TEXT)) throw new Error("entry must be one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length}/160 chars)`);
console.log(TEXT);
