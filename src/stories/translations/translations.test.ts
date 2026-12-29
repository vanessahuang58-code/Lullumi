import { describe, expect, it, jest } from '@jest/globals';

import { starterStories } from '../starter';
import { ageGroups, readingLevels } from '../starter/types';
import { inLanguage, translations } from '.';
import type { StoryTranslation } from './types';

const byId = new Map(starterStories.map((story) => [story.id, story]));

const each = Object.entries(translations).flatMap(([language, stories]) =>
  Object.keys(stories).map((id) => [language, id] as const),
);

describe.each(each)('the %s words of %s', (language, id) => {
  it('match the English story page for page, keeping the child’s name', () => {
    const english = byId.get(id)!;
    expect(english).toBeDefined();
    // Jest can't run the app's dynamic imports, so the file is read the way the import names it.
    const words = jest.requireActual<{ default: StoryTranslation }>(`./${language}/${id}`).default;
    for (const age of ageGroups) {
      for (const level of readingLevels) {
        const pages = words.text[age][level];
        expect(pages).toHaveLength(english.text[age][level].length);
        english.text[age][level].forEach((page, i) => {
          // Every page that names the child still does.
          if (page.includes('{name}')) expect(pages[i]).toContain('{name}');
        });
      }
    }
    expect(words.choices?.length ?? 0).toBe(english.choices?.length ?? 0);
    const story = inLanguage(english, words);
    expect(story.scenes).toBe(english.scenes);
    expect(story.choices?.map((moment) => moment.options.map((option) => option.icon))).toEqual(
      english.choices?.map((moment) => moment.options.map((option) => option.icon)),
    );
  });
});
