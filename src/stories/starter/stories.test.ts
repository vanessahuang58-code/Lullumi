import { describe, expect, it } from '@jest/globals';

import { starterStories } from '.';
import { usesPet } from './pet';
import { ageGroups, readingLevels, storyPages } from './reading';
import type { PageTexts, ReadingLevel } from './types';

const levels = Object.keys(readingLevels) as ReadingLevel[];

function averageWords(pages: PageTexts): number {
  return pages.reduce((sum, page) => sum + page.split(/\s+/).length, 0) / pages.length;
}

/** Story words without the child's name, the pet's tokens or the pet-only brackets. */
function withoutTokens(text: string): string {
  return text.replace(/\{(name|pet|Pet|pet’s|pet:move)\}|\[\[|\]\]/g, '');
}

describe('starter stories', () => {
  it('have unique ids', () => {
    const ids = starterStories.map((story) => story.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(starterStories.map((story) => [story.id, story] as const))('%s', (_id, story) => {
    it('writes the pet so it fits any friend, one or many, coming or not', () => {
      // The shelf shows the blurb before anyone picks a pet.
      expect(usesPet(story.blurb)).toBe(false);
      const words = [
        ...ageGroups.flatMap((age) => levels.flatMap((level) => story.text[age][level])),
        ...(story.choices ?? []).flatMap((c) => [c.ask, ...c.options.map((o) => o.line)]),
      ];
      if (!story.petSpot) {
        expect(words.filter(usesPet)).toEqual([]);
        return;
      }
      expect(words.some(usesPet)).toBe(true);
      for (const text of words) {
        // A verb that changes for one friend or three Moonmoths.
        expect(text).not.toMatch(/\{[pP]et\} (is|was|has|does|[a-z]+[^s’]s)\b/);
        // A sentence opens with {Pet}, never {pet}.
        expect(text).not.toMatch(/(^|[.!?…]\s+|[“‘]\s*|\[\[)\{pet\}/);
        expect(text.split('[[').length).toBe(text.split(']]').length);
        // Without a stand-in, the pet appears only in words that drop out when it stays home.
        if (!story.petSpot.standIn) {
          expect(text.replace(/\[\[[^\]]*\]\]/g, '')).not.toMatch(/\{(pet|Pet|pet’s|pet:move)\}/);
        }
      }
    });

    it('has 8 to 18 pages', () => {
      expect(story.scenes.length).toBeGreaterThanOrEqual(8);
      expect(story.scenes.length).toBeLessThanOrEqual(18);
    });

    it("asks its questions by the child's name, between pages, in order", () => {
      const after = (story.choices ?? []).map((choice) => choice.afterPage);
      expect(after).toEqual([...after].sort((a, b) => a - b));
      expect(new Set(after).size).toBe(after.length);
      for (const choice of story.choices ?? []) {
        expect(choice.afterPage).toBeGreaterThanOrEqual(1);
        expect(choice.afterPage).toBeLessThan(story.scenes.length);
        expect(choice.ask).toContain('{name}');
      }
    });

    it.each(ageGroups)(
      'ages %s: every level has a page for each picture and names the child',
      (age) => {
        for (const level of levels) {
          const pages = story.text[age][level];
          expect(pages).toHaveLength(story.scenes.length);
          expect(pages.some((page) => page.includes('{name}'))).toBe(true);
          for (const page of pages) expect(withoutTokens(page)).not.toMatch(/[{}[\]]/);
        }
      },
    );

    it.each(ageGroups)('ages %s: levels get longer from simple to challenging', (age) => {
      const [simple, harder, challenging] = levels.map((level) =>
        averageWords(story.text[age][level]),
      );
      expect(simple).toBeLessThan(harder);
      expect(harder).toBeLessThan(challenging);
    });

    it('names its voice when it uses touches, and only a few different ones', () => {
      const used = story.touches ?? [];
      expect(new Set(used).size).toBe(used.length);
      expect(used.length).toBeLessThanOrEqual(3);
      if (used.length) expect(story.voice).toBeDefined();
    });

    it.each(levels)('%s level gets longer with each older age group', (level) => {
      const lengths = ageGroups.map((age) => averageWords(story.text[age][level]));
      for (let i = 1; i < lengths.length; i++) expect(lengths[i]).toBeGreaterThan(lengths[i - 1]);
    });
  });

  it.each(starterStories.map((story) => [story.id, story] as const))(
    "%s: puts the child's name in place",
    (_id, story) => {
      const text = storyPages(story, '4-5', 'simple', 'Arya').join(' ');
      expect(text).toContain('Arya');
      expect(text).not.toContain('{name}');
    },
  );

  it('keeps names with special characters as typed', () => {
    const story = starterStories[0];
    const text = storyPages(story, '2-3', 'simple', "Ann$'x$&").join(' ');
    expect(text).toContain("Ann$'x$&");
  });
});
