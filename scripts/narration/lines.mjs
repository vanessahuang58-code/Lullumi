// Writes every sentence the recorded storyteller must be able to say, split the way the app
// splits them, as a JSON list for record.py:
//   node scripts/narration/lines.mjs <out.json> scripts/narration/{app,game,speaker}-lines.json
// The lists after the first hold what the app's other speakers say, as `say` gets it.
import { globSync, readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';

import { answerAsked } from '../../src/reader/answerAsked.ts';
import { sentences } from '../../src/reading/recorded.ts';

// The app's files import each other without `.ts`, and from `@/` for `src/`.
const src = new URL('../../src/', import.meta.url).href;
registerHooks({
  resolve(name, context, next) {
    const path = name.replace(/^@\//, src);
    return next(path !== name || /^\.{1,2}\/[^.]+$/.test(name) ? `${path}.ts` : name, context);
  },
});
const { echoBits } = await import('../../src/reading/echo.ts');
const { blurbFor } = await import('../../src/stories/starter/reading.ts');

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
  'fox-cub-who-followed-the-moon',
  'moonmoths-lost-lullaby',
  ...Object.keys(JSON.parse(readFileSync(`${root}/src/reader/paintedPages.json`, 'utf8'))),
]);

/** The books recorded in little bits too, for repeating a few words at a time (`src/learn/`). */
const echoBooks = ['fox-cub-who-followed-the-moon'];

const [out, ...more] = process.argv.slice(2);
const lines = [];
for (const id of books) {
  const [file] = globSync(`src/stories/{starter,starter/*,fables}/${id}.ts`, { cwd: root });
  const { default: story } = await import(`${root}/${file}`);
  // The cover's speaker, also before the app knows a name, and the ending's.
  lines.push(
    `${story.title}. ${story.blurb}`,
    `${story.title}. ${blurbFor(story.blurb, '', 'your child')}`,
    `For grown-ups: ${story.lesson}`,
  );
  for (const levels of Object.values(story.text))
    for (const pages of Object.values(levels)) lines.push(...pages);
  for (const { ask, options } of story.choices ?? [])
    lines.push(
      ask,
      ...options.flatMap(({ label, line }, index) => [answerAsked(label, index), line]),
    );
  if (!echoBooks.includes(id)) continue;
  const said = Object.values(story.text).flatMap((levels) => Object.values(levels).flat());
  // An answer's line is repeated with the page it opens.
  said.push(...(story.choices ?? []).flatMap(({ options }) => options.map(({ line }) => line)));
  for (const text of said)
    // A stand-in for the name, as the app cuts a page once the name is in it.
    for (const bit of echoBits(text.replaceAll('{name}', 'NAME')))
      lines.push(bit.say.replaceAll('NAME', '{name}'));
}
for (const file of more) lines.push(...JSON.parse(readFileSync(file, 'utf8')));
const all = [...new Set(lines.flatMap(sentences))];
writeFileSync(out, JSON.stringify(all, null, 1));
console.log(all.length, 'sentences');
