// Your Game Character's One-Line Yelp Review of How You Play
//
// Skipped cutscene, hoarded potions, AFK in a swamp, and lag blamed for the death: four concrete player habits stacked so the character's grievance escalates to the punchline.
//
// The gate accepts 1 to 199 characters of UTF-8 text and rejects
// whitespace-only output, so this program validates its line before
// writing it rather than submitting something invalid.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = '★★☆☆☆ — He skipped my cutscene, hoarded 99 potions for a boss he never fights, then left me AFK in a swamp for dinner; I died, he blamed lag.';

function validate(line: string): void {
  if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
    throw new Error(`entry is ${line.length} characters; gate needs 1-199`);
  }
}

function persist(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'entry.txt'), ENTRY, 'utf8');
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
persist(outDir);
if (outDir !== 'output') {
  try { persist('output'); } catch { /* mounted dir is the one that counts */ }
}
