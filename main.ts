// Your Fridge's Worst Advice — make.fun entry
// The smart blinds give their owner terrible advice, with total sincerity:
// hiding from the sun is a foolproof way to hide from your boss.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Stay in bed — I closed the blinds so the sun can't see you skipped work, and if the sun can't find you, neither can your boss.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
// Gate: the entry must be UTF-8, 1–280 chars, not only whitespace.
if (LINE.length < 1 || LINE.length > 280 || !LINE.trim()) {
  throw new Error(`entry line length ${LINE.length} is outside 1-280`);
}
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
