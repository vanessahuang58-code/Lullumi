// Writes every sentence the recorded storyteller must be able to say, split the way the app
// splits them, as a JSON list for record.py:
//   node scripts/narration/lines.mjs <out.json> scripts/narration/{app,game}-lines.json
// The lists after the first hold what the app's other speakers say, as `say` gets it.
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

import { answerAsked } from '../../src/reader/answerAsked.ts';
import { sentences } from '../../src/reading/recorded.ts';

const root = `${import.meta.dirname}/../..`;

/** The books the storyteller has recorded: the Start here ones, and all with painted pages. */
const books = new Set([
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
  ...Object.keys(JSON.parse(readFileSync(`${root}/src/reader/paintedPages.json`, 'utf8'))),
]);

const storyOf = async (id) => {
  const [file] = globSync(`src/stories/{starter,starter/*,fables}/${id}.ts`, { cwd: root });
  if (!file) throw new Error(`No book found named ${id}`);
  return (await import(`${root}/${file}`)).default;
};

const [out, ...more] = process.argv.slice(2);
const lines = [];
/** What a book says besides its pages: the cover's speaker, the ending's, and the choices. */
const addCoverAndChoices = (story) => {
  lines.push(`${story.title}. ${story.blurb}`, `For grown-ups: ${story.lesson}`);
  for (const { ask, options } of story.choices ?? [])
    lines.push(
      ask,
      ...options.flatMap(({ label, line }, index) => [answerAsked(label, index), line]),
    );
};
for (const id of books) {
  const story = await storyOf(id);
  addCoverAndChoices(story);
  for (const levels of Object.values(story.text))
    for (const pages of Object.values(levels)) lines.push(...pages);
}
// Every poem, also of a book whose pictures are not in the app yet.
for (const file of globSync('src/stories/poems/*.ts', { cwd: root })) {
  if (/(^index|\.test)\.ts$/.test(basename(file))) continue;
  const { default: poem } = await import(`${root}/${file}`);
  addCoverAndChoices(await storyOf(basename(file, '.ts')));
  lines.push(...poem);
}
for (const file of more) lines.push(...JSON.parse(readFileSync(file, 'utf8')));
const all = [...new Set(lines.flatMap(sentences))];
writeFileSync(out, JSON.stringify(all, null, 1));
console.log(all.length, 'sentences');
