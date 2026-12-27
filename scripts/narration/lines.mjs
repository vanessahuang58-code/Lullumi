// Writes every sentence the recorded storyteller must be able to say, split the way the app
// splits them, as a JSON list for record.py:
//   node scripts/narration/lines.mjs <out.json> scripts/narration/{app,game}-lines.json
// The lists after the first hold what the app's other speakers say, as `say` gets it.
import { readFileSync, writeFileSync } from 'node:fs';

import { sentences } from '../../src/reading/recorded.ts';

/** The books the storyteller has recorded. */
const books = [
  'haunted-house-pumpkin-street',
  'whale-with-the-hiccups',
  'forest-that-forgot-to-glow',
  'robot-who-couldnt-follow-instructions',
  'penguin-who-wanted-to-be-a-flamingo',
  'lunar-new-year-dragon',
  'little-lamp-diwali',
  'secret-garden-kingdom',
  'dinosaur-who-ate-the-homework',
  'night-the-stars-fell-down',
  'collected-clouds',
  'mermaid-who-lost-her-voice',
  'moonmoths-lost-lullaby',
];

const [out, ...more] = process.argv.slice(2);
const lines = [];
for (const id of books) {
  const { default: story } = await import(`../../src/stories/starter/${id}.ts`);
  // The cover's speaker, and the ending's.
  lines.push(`${story.title}. ${story.blurb}`, `For grown-ups: ${story.lesson}`);
  for (const levels of Object.values(story.text))
    for (const pages of Object.values(levels)) lines.push(...pages);
  for (const { ask, options } of story.choices ?? [])
    lines.push(ask, ...options.map((option) => option.line));
}
for (const file of more) lines.push(...JSON.parse(readFileSync(file, 'utf8')));
const all = [...new Set(lines.flatMap(sentences))];
writeFileSync(out, JSON.stringify(all, null, 1));
console.log(all.length, 'sentences');
