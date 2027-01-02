import { describe, expect, it } from '@jest/globals';

import { schoolGrades } from '@/words/grades';

import { starterStories } from '.';
import { blurbFor, gradeForVersion, storyPages, storyVersion, stretchAvailable } from './reading';
import { ageGroups, readingLevels } from './types';
import type { PageTexts } from './types';

function averageWords(pages: PageTexts): number {
  return pages.reduce((sum, page) => sum + page.split(/\s+/).length, 0) / pages.length;
}

describe('starter stories', () => {
  it('have unique ids', () => {
    const ids = starterStories.map((story) => story.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  describe.each(starterStories.map((story) => [story.id, story] as const))('%s', (_id, story) => {
    it('has 8 to 34 pages', () => {
      expect(story.scenes.length).toBeGreaterThanOrEqual(8);
      expect(story.scenes.length).toBeLessThanOrEqual(34);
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
        for (const level of readingLevels) {
          const pages = story.text[age][level];
          expect(pages).toHaveLength(story.scenes.length);
          expect(pages.some((page) => page.includes('{name}'))).toBe(true);
          for (const page of pages) expect(page.replace(/\{name\}/g, '')).not.toMatch(/[{}]/);
        }
      },
    );

    it.each(ageGroups)('ages %s: levels get longer from simple to challenging', (age) => {
      const [simple, harder, challenging] = readingLevels.map((level) =>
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

    it.each(readingLevels)('%s level gets longer with each older age group', (level) => {
      const lengths = ageGroups.map((age) => averageWords(story.text[age][level]));
      for (let i = 1; i < lengths.length; i++) expect(lengths[i]).toBeGreaterThan(lengths[i - 1]);
    });
  });

  it.each(starterStories.map((story) => [story.id, story] as const))(
    "%s: puts the child's name in place",
    (_id, story) => {
      const text = storyPages(story, { age: '4-5', level: 'simple' }, 'Arya').join(' ');
      expect(text).toContain('Arya');
      expect(text).not.toContain('{name}');
    },
  );

  it('keeps names with special characters as typed', () => {
    const story = starterStories[0];
    const text = storyPages(story, { age: '2-3', level: 'simple' }, "Ann$'x$&").join(' ');
    expect(text).toContain("Ann$'x$&");
  });
});

describe('storyVersion', () => {
  it('offers easier and harder words only where they change the version', () => {
    expect(stretchAvailable('pre', 'easier')).toBe(false);
    expect(stretchAvailable('5', 'harder')).toBe(false);
    expect(stretchAvailable('pre', 'harder')).toBe(true);
    expect(stretchAvailable('5', 'easier')).toBe(true);
    for (const grade of schoolGrades) expect(stretchAvailable(grade, 'right')).toBe(true);
  });

  it('gives each grade its own version, from the shortest to the longest', () => {
    const versions = schoolGrades.map((grade) => storyVersion(grade, 'right'));
    expect(versions[0]).toEqual({ age: '2-3', level: 'simple' });
    expect(versions.at(-1)).toEqual({ age: '8-9', level: 'challenging' });
    expect(new Set(versions.map((v) => `${v.age} ${v.level}`)).size).toBe(versions.length);
  });

  it('moves one grade down for easier words and one up for harder words', () => {
    expect(storyVersion('2', 'easier')).toEqual(storyVersion('1', 'right'));
    expect(storyVersion('2', 'harder')).toEqual(storyVersion('3', 'right'));
  });

  it('finds the grade that reads a version an older app saved', () => {
    for (const grade of schoolGrades)
      expect(gradeForVersion(storyVersion(grade, 'right'))).toBe(grade);
    expect(gradeForVersion({ age: '2-3', level: 'challenging' })).toBe('pre');
    expect(gradeForVersion({ age: '8-9', level: 'simple' })).toBe('3');
  });

  it('stays at the shortest and longest versions at the ends', () => {
    expect(storyVersion('pre', 'easier')).toEqual(storyVersion('pre', 'right'));
    expect(storyVersion('5', 'harder')).toEqual(storyVersion('5', 'right'));
  });

  it('tells what a book is about before it knows the child’s name', () => {
    const blurb = '{name} meets a bull. {name}’s hat helps {name}.';
    expect(blurbFor(blurb, 'Mia', 'your child')).toBe('Mia meets a bull. Mia’s hat helps Mia.');
    expect(blurbFor(blurb, '', 'your child')).toBe(
      'Your child meets a bull. Your child’s hat helps your child.',
    );
  });
});
