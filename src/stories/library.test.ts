import { describe, expect, it } from '@jest/globals';

import { library } from './library';
import { starterStories, type StarterStory } from './starter';

// `library.ts` is made by scripts/library-index.mjs; these fail when it is out of date.
describe('library (if this fails, run node scripts/library-index.mjs)', () => {
  it('lists every starter story in shelf order, with its shelf details', () => {
    expect(library.map(({ load: _load, ...details }) => details)).toEqual(
      starterStories.map((story) => ({
        id: story.id,
        title: story.title,
        mood: story.mood,
        ...(story.genre ? { genre: story.genre } : {}),
        blurb: story.blurb,
        pages: story.scenes.length,
      })),
    );
  });

  it('loads each story from its own file', () => {
    const byId = new Map(starterStories.map((story) => [story.id, story]));
    for (const entry of library) {
      // Jest can't run `import()`, so this reads the file it names.
      const file = /import\(['"]([^'"]+)['"]\)/.exec(String(entry.load))?.[1];
      expect(file).toBeDefined();
      // eslint-disable-next-line @typescript-eslint/no-require-imports -- the file is only known at run time
      const story = (require(file!) as { default: StarterStory }).default;
      expect(story).toBe(byId.get(entry.id));
    }
  });
});
