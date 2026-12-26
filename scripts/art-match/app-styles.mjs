// Writes src/artStyles/catalog.json: the art styles a family can pick for a story they make,
// with only what the app shows and scores (no image prompts). Run after changing a style:
//
//   node scripts/art-match/app-styles.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { loadStyles } from './styles.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '../../src/artStyles/catalog.json');
const styles = loadStyles()
  .filter((s) => !s.profile.off)
  .map((s) => ({
    number: s.number,
    name: s.name,
    group: s.group,
    look: s.look,
    when: s.when,
    palette: s.palette,
    mediums: [...s.mediums],
    profile: s.profile,
  }));
writeFileSync(out, `${JSON.stringify(styles)}\n`);
console.log(`${styles.length} styles -> ${out}`);
