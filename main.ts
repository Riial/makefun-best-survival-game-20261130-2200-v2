// WHITEOUT hand-in: copy the static game and its four screenshots to the output
// directory, then write the judge dossier with the vendored make.fun library.
// Screenshot staging states live in game/src/shots.js; every HUD number in the
// shots (recipes crafted, wolf count, gear) is derived from those states.
import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

// Pre-flight: refuse locally with a readable reason instead of failing at the grader.
function preflight(): string[] {
  const problems: string[] = [];
  const shotsDir = join(here, 'screenshots');
  const shots = existsSync(shotsDir) ? readdirSync(shotsDir).filter((n) => /\.(jpe?g|png)$/i.test(n)).sort() : [];
  if (shots.length < 3 || shots.length > 4) problems.push(`screenshots: ${shots.length} images (need 3-4)`);
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > caps.screenshots.max_bytes) problems.push(`screenshots/${name}: ${bytes} bytes over ${caps.screenshots.max_bytes}`);
  }
  const indexBytes = statSync(join(here, 'game', 'index.html')).size;
  if (indexBytes > 1048576) problems.push(`game/index.html: ${indexBytes} bytes over 1 MiB`);
  let gameFiles = 0; let gameBytes = 0;
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) walk(path);
      else if (entry.isFile()) { gameFiles += 1; gameBytes += statSync(path).size; }
    }
  };
  walk(join(here, 'game'));
  if (gameFiles > caps.game_max_files) problems.push(`game/: ${gameFiles} files over ${caps.game_max_files}`);
  if (gameBytes > caps.game_max_bytes) problems.push(`game/: ${gameBytes} bytes over ${caps.game_max_bytes}`);
  console.log(`WHITEOUT pre-flight: ${shots.length} screenshots, game ${gameFiles} files / ${gameBytes} bytes, index ${indexBytes} bytes`);
  return problems;
}

const problems = preflight();
if (problems.length > 0) {
  for (const problem of problems) console.error(`pre-flight: ${problem}`);
  process.exit(1);
}

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier);
console.log(`WHITEOUT dossier written to ${join(out, 'dossier.json')} (${dossier.length} bytes)`);
