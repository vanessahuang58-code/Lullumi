import { readdirSync } from 'node:fs';

import { describe, expect, it, jest } from '@jest/globals';

import { starterStories } from '../starter';
import { ageGroups, readingLevels, type PageTexts } from '../starter/types';
import { inPoem, poems } from '.';

it('lists every poem file', () => {
  const files = readdirSync(__dirname).filter((file) => /^[a-z0-9-]+\.ts$/.test(file));
  expect(files.map((file) => file.slice(0, -3)).filter((id) => id !== 'index')).toEqual(
    Object.keys(poems).sort(),
  );
});

const byId = new Map(starterStories.map((story) => [story.id, story]));

describe.each(Object.keys(poems))('the poem of %s', (id) => {
  // Jest can't run the app's dynamic imports, so the file is read the way the import names it.
  const poem = jest.requireActual<{ default: PageTexts }>(`./${id}`).default;
  const story = byId.get(id)!;

  it('has a page for every page of its story, and names the child', () => {
    expect(poem).toHaveLength(story.scenes.length);
    expect(poem.join()).toContain('{name}');
    const { text } = inPoem(story, poem);
    for (const age of ageGroups)
      for (const level of readingLevels) expect(text[age][level]).toBe(poem);
  });

  it('keeps the name out of its verses, where its beats would break the rhythm', () => {
    const verses = poem.flatMap((page) => page.split('\n\n')).filter((part) => part.includes('\n'));
    expect(verses.length).toBeGreaterThan(0);
    for (const verse of verses) expect(verse).not.toContain('{name}');
  });
});
