import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { moveName } from './cube.mjs';
import { initTables, solveOne } from './solver.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
initTables();
const ids = readdirSync(I).sort();
let pool = 108000000;
for (let i = 0; i < ids.length; i++) {
  const id = ids[i];
  const s0 = readFileSync(join(I, id, 'cube.txt'), 'utf8').trim();
  const rem = ids.length - i;
  const reserve = (rem - 1) * 4000000;
  const budget = Math.max(4000000, Math.min(34000000, Math.floor((pool - reserve) / Math.max(1, rem * 0.45))));
  const r = solveOne(s0, budget);
  pool -= r.nodes;
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), r.moves.map(moveName).join(' ') + '\n');
}
