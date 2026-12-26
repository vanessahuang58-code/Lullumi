// Recommends art styles for one new story (Vanessa 12-26): instead of scrolling the whole
// catalog, a child or parent sees about 12 styles that fit the story, best first and varied,
// with every other style that may be used behind "See more".
//
//   node scripts/art-match/recommend.mjs "a dragon who is scared of the dark" [--bedtime] [--count 12]
//
// Uses the library matcher's Book DNA and scoring, so a new story is judged the same way as a
// library book, with the same hard rules (no daytime styles at bedtime, culture styles only
// for stories set there, switched-off styles never).
import { pathToFileURL } from 'node:url';

import { bookDna } from './book-dna.mjs';
import { bookTopics, score } from './score.mjs';
import { loadStyles } from './styles.mjs';

/** Recommended picks never go below this fit; weaker styles stay under "See more". */
export const minimumFit = 70;

/** Book DNA for a story that so far is only an idea (and, once made, its page texts). */
export function ideaDna(idea, { bedtime = false, title = idea, pages = [] } = {}) {
  // A short idea is repeated across the page slots so word counts reach the same levels as a
  // written book's; a made story passes its real pages instead.
  const scenes = pages.length ? pages : [idea, idea, idea];
  const book = {
    id: 'new-story',
    title,
    blurb: idea,
    lesson: '',
    mood: bedtime ? 'bedtime' : 'day',
    artStyle: '',
    scenes,
    text: scenes.join(' '),
  };
  const dna = bookDna(book, () => null);
  const allTopics = bookTopics(dna);
  // A daytime moon story is a space adventure, not a night scene.
  if (allTopics.moon && !bedtime) allTopics.space = Math.max(allTopics.space ?? 0, allTopics.moon);
  return { ...dna, allTopics };
}

const lookKeys = ['energy', 'detail', 'brightness', 'strength'];

/** 0-1: how alike two styles look, from their group and their look numbers. */
function likeness(a, b) {
  const look =
    lookKeys.reduce((sum, k) => sum + (1 - Math.abs(a.profile[k] - b.profile[k]) / 4), 0) /
    lookKeys.length;
  return (a.group === b.group ? 0.5 : 0) + 0.5 * look;
}

/**
 * The varied best few: each next pick is the best fit after a penalty for looking like a style
 * already picked, so the list isn't twelve watercolours.
 */
function varied(ranked, count) {
  const picks = [];
  const pool = ranked.filter((r) => r.score >= minimumFit);
  while (picks.length < count && pool.length) {
    let best = 0;
    let bestValue = -Infinity;
    pool.forEach((r, i) => {
      const alike = Math.max(0, ...picks.map((p) => likeness(p.style, r.style)));
      const value = r.score - 25 * Math.max(0, alike - 0.55);
      if (value > bestValue) {
        bestValue = value;
        best = i;
      }
    });
    picks.push(pool.splice(best, 1)[0]);
  }
  return picks;
}

/** { top: about `count` varied best fits, more: every other usable style, best first }. */
export function recommend(
  idea,
  { bedtime = false, count = 12, pages, styles = loadStyles() } = {},
) {
  const dna = ideaDna(idea, { bedtime, pages });
  const ranked = styles
    .map((style) => ({ style, result: score(dna, style) }))
    .filter((r) => r.result)
    .map(({ style, result }) => ({ style, score: result.score, why: result.why }))
    .sort((a, b) => b.score - a.score);
  const top = varied(ranked, count).sort((a, b) => b.score - a.score);
  const chosen = new Set(top.map((r) => r.style.id));
  return { dna, top, more: ranked.filter((r) => !chosen.has(r.style.id)) };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const countAt = args.indexOf('--count');
  const count = countAt === -1 ? 12 : Number(args[countAt + 1]);
  const idea = args.filter((a, i) => !a.startsWith('--') && i !== countAt + 1).join(' ');
  if (!idea)
    throw new Error('Give a story idea, for example: "a dragon who is scared of the dark"');
  const { top, more } = recommend(idea, { bedtime: args.includes('--bedtime'), count });
  for (const r of top)
    console.log(`${r.score}  ${r.style.name} (${r.style.group}): ${r.why.join('; ')}`);
  console.log(`+ ${more.length} more under "See more"`);
}
