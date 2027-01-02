// Builds the review page for the art director's picks:
//   node scripts/art-match/dashboard.mjs <out-folder>
// Writes <out-folder>/index.html and data.json from data/art-styles/.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { addedStyles, laterStyles } from './styles-added.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const data = join(here, '../../data/art-styles');
const out = process.argv[2];
if (!out) throw new Error('Usage: node scripts/art-match/dashboard.mjs <out-folder>');
mkdirSync(out, { recursive: true });

const run = JSON.parse(readFileSync(join(data, 'assignments.json'), 'utf8'));
const styles = JSON.parse(readFileSync(join(data, 'styles.json'), 'utf8'));

const slim = {
  diversity: run.creative_diversity,
  weights: run.weights,
  bestOnly: run.best_only,
  shelfNames: run.shelf_names,
  portfolioCount: styles.length - addedStyles.length - Object.keys(laterStyles).length,
  styles: styles.map((s) => ({
    id: s.id,
    n: s.number,
    name: s.name,
    group: s.group,
    look: s.look,
    fits: s.fits,
    when: s.when,
    pal: s.palette,
    off: s.profile.off,
    care: s.watchOut || '',
    prompt: s.prompt,
  })),
  books: run.assignments.map((a) => ({
    id: a.book_id,
    t: a.title,
    shelf: a.shelf,
    mood: a.mood ?? '',
    series: a.series ?? '',
    s: a.assigned_style_id,
    score: a.compatibility_score ?? null,
    div: a.diversity_score ?? null,
    conf: a.confidence ?? '',
    why: a.explanation ?? 'Already painted in its own style: kept as it is.',
    st: a.assignment_status,
    alts: (a.alternative_styles ?? []).map((x) => [x.id, x.score, x.kind]),
    best: a.best_possible ? [a.best_possible.id, a.best_possible.score] : null,
    warn: a.warnings ?? [],
    f: a.factor_scores ?? null,
  })),
};
writeFileSync(join(out, 'data.json'), JSON.stringify(slim));
writeFileSync(join(out, 'index.html'), readFileSync(join(here, 'dashboard.html'), 'utf8'));
console.log(`Wrote ${out}`);
