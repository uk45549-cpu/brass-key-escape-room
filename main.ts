// The Brass Key — escape room entry hand-in program (Node 22+, standard library only).
//
// The game itself is the static page in game/index.html: one self-contained file,
// no network requests, played with mouse and keyboard. This program's only job is
// delivery: copy game/ and screenshots/ next to the dossier the judge reads, and
// write that dossier with the kit's vendored buildDossier library, unchanged.
//
// In the grader the destination is /output. Locally, point MAKEFUN_OUTPUT_DIR at a
// folder to preview exactly what would be handed in:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game locally with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps mirror the competition gate: dossier text 160 KiB, at most 4 screenshots of
// 256 KiB each, game/ at most 993 entries and 48 MiB, paths at most 1000 bytes.
const gateCaps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(entryDir, 'game'), join(outputDir, 'game'), { recursive: true });

const shotsDir = join(entryDir, 'screenshots');
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, gateCaps));
console.log(`Handed in The Brass Key: game, screenshots and dossier.json written to ${outputDir}`);
