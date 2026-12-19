// Lists every story's shelf details, and which file holds its pages, in
// src/stories/library.ts, so the app loads a book's words only when it is
// opened. Run it after adding, renaming or changing a story:
//   node scripts/library-index.mjs && yarn prettier --write src/stories/library.ts
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// The stories import each other without file endings, as Metro allows; Node needs them.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('.') && context.parentURL?.endsWith('.ts')) {
      const base = fileURLToPath(new URL(specifier, context.parentURL));
      for (const file of [`${base}.ts`, join(base, 'index.ts')]) {
        if (existsSync(file)) return next(pathToFileURL(file).href, context);
      }
    }
    return next(specifier, context);
  },
});

const stories = join(dirname(fileURLToPath(import.meta.url)), '../src/stories');
const notStories = new Set(['index.ts', 'types.ts', 'craft.ts', 'reading.ts']);

/** Each story's file, as an import path from `src/stories/`, by story id. */
const files = new Map();
for (const folder of [
  'starter',
  'starter/friends',
  'starter/true-stories',
  'starter/learning-nook',
  'fables',
]) {
  for (const file of readdirSync(join(stories, folder))) {
    if (!file.endsWith('.ts') || file.endsWith('.test.ts') || notStories.has(file)) continue;
    const path = join(stories, folder, file);
    const { default: story } = await import(pathToFileURL(path).href);
    files.set(story.id, `./${relative(stories, path).slice(0, -3)}`);
  }
}

const { starterStories } = await import(pathToFileURL(join(stories, 'starter/index.ts')).href);

const entries = starterStories.map((story) => {
  const file = files.get(story.id);
  if (file === undefined) throw new Error(`No file found for story ${story.id}`);
  const details = {
    id: story.id,
    title: story.title,
    mood: story.mood,
    ...(story.genre ? { genre: story.genre } : {}),
    blurb: story.blurb,
    pages: story.scenes.length,
  };
  return [
    '  {',
    ...Object.entries(details).map(([key, value]) => `    ${key}: ${JSON.stringify(value)},`),
    `    load: (): StoryModule => import('${file}'),`,
    '  },',
  ].join('\n');
});

writeFileSync(
  join(stories, 'library.ts'),
  `// Made by scripts/library-index.mjs from the stories. Do not edit by hand.
import type { Genre, StarterStory } from './starter/types';

/** A story as the shelf shows it, with its pages loaded only when it is opened. */
export interface LibraryEntry {
  readonly id: string;
  readonly title: string;
  readonly mood: StarterStory['mood'];
  readonly genre?: Genre;
  /** One line for parents on what happens, with \`{name}\` for the child. */
  readonly blurb: string;
  readonly pages: number;
  readonly load: () => StoryModule;
}

/**
 * Each \`load\` names this return type, so TypeScript checks every book against
 * one type instead of building a union of a thousand module types.
 */
type StoryModule = Promise<{ readonly default: StarterStory }>;

/** Every starter story, in shelf order. */
export const library: readonly LibraryEntry[] = [
${entries.join('\n')}
];
`,
);
console.log(`${entries.length} stories listed`);
