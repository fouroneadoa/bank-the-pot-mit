// Bank the Pot - or Mit Takes It: hands the game in. Copies game/ and screenshots/ from beside
// this file to the output directory and writes dossier.json with the kit's vendored library.
// Outside the grader, MAKEFUN_OUTPUT_DIR (or OUT_DIR) stands in for /output.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR ?? '/output';

function copyTree(name: string): void {
  const src = join(here, name);
  if (!existsSync(src)) throw new Error(`missing ${name}/ beside main.ts`);
  mkdirSync(join(out, name), { recursive: true });
  cpSync(src, join(out, name), { recursive: true });
}

copyTree('game');
copyTree('screenshots');
mkdirSync(out, { recursive: true });
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`bank-the-pot-mit: game + screenshots + dossier.json (${dossier.length} bytes) -> ${out}`);
