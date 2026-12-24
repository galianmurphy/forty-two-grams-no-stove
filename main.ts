// Entry for make.fun "One Bowl, Five Minutes: Best High-Protein
// Snack": one vivid recipe line, at most 180 characters, written
// to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Greek yogurt and cottage cheese, a tuna pouch, diced ' +
  'cucumber, cherry tomatoes, everything-bagel spice, hot sauce, ' +
  'lemon: stir and crunch — about 42g protein, zero cooking.';

const chars = [...line].length;
if (chars > 180) throw new Error(`line too long: ${chars}`);
if (line.includes('\n')) throw new Error('line must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote ${chars}/180 chars`);
