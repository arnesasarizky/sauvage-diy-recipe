import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short DIY recipe recreating the Dior Sauvage scent at home from its
// public notes. 60 drops of concentrate = 3 ml; 17 ml perfumer's alcohol
// makes a 20 ml bottle at 15% (EDP strength).
const ENTRY =
  "Sauvage at Home — 20 ml EDP, 15%. " +
  "Top: Calabrian bergamot 16 drops. " +
  "Heart: lavender 12 drops, Sichuan pepper 5 drops, star anise 3 drops, pink pepper 4 drops. " +
  "Base: ambroxan 8 drops, vanilla absolute 6 drops, cedarwood 6 drops. " +
  "Total concentrate 3 ml (60 drops). " +
  "Ambroxan pours slowly: warm the bottle 1 minute in warm water, then stir it into the bergamot first so it blends evenly. " +
  "Method: add oils to a 30 ml amber glass bottle in base-to-top order, cap and swirl 30 seconds. " +
  "Macerate 14 days in a cool dark cupboard, shaking gently once daily. " +
  "Dilute with 17 ml perfumer's alcohol (190 proof) for a 15% EDP; chill 24 hours, filter through coffee paper, rebottle and rest 48 hours before first wear. " +
  "Wear: 2 sprays on pulse points; scent lasts 4-6 hours. " +
  "Safety: patch-test one diluted drop on the inner arm, wait 24 hours; alcohol is flammable — no flame, mix near an open window; keep from eyes and children; store cool, dark, upright, labelled with the date.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Self-checks: gate is 1-1000 characters, not only whitespace.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1-1000 gate`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("written file does not match the entry text exactly");
}
console.log(`wrote ${outPath} (${chars} characters)`);
