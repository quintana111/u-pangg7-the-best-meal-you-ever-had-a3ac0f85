// A u-pangg7-the-best-meal-you-ever-had-a3ac0f85 entry (Node 22, standard
// library only): it writes one fixed sentence, at most 200 characters, about
// the best meal the author ever had, to /output/entry.txt. The sentence is
// one memory, kept concrete and personal on purpose: a grandmother, a second
// helping of rendang, her exact words, and a twenty-year yardstick every
// later meal is still measured against. The judge reads exactly the bytes
// written, so write no line end you do not mean to show.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY =
  "My grandmother pressed a second helping of rendang onto my plate, said 'eat, you're too thin,' and twenty years later I still measure every meal against that one.";

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY);
