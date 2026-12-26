import { describe, expect, it, jest } from '@jest/globals';

import { starterStories } from '../starter';
import type { PageTexts } from '../starter/types';
import { inPoem, poems } from '.';

const byId = new Map(starterStories.map((story) => [story.id, story]));

describe.each(Object.keys(poems))('the poem of %s', (id) => {
  // Jest can't run the app's dynamic imports, so the file is read the way the import names it.
  const poem = jest.requireActual<{ default: PageTexts }>(`./${id}`).default;
  const story = byId.get(id)!;

  it('has a page for every page of its story, and names the child', () => {
    expect(poem).toHaveLength(story.scenes.length);
    expect(poem.join()).toContain('{name}');
    expect(inPoem(story, poem).text['8-9'].challenging).toBe(poem);
  });

  it('keeps the name out of its verses, where its beats would break the rhythm', () => {
    const verses = poem.flatMap((page) => page.split('\n\n')).filter((part) => part.includes('\n'));
    expect(verses.length).toBeGreaterThan(0);
    for (const verse of verses) expect(verse).not.toContain('{name}');
  });
});
