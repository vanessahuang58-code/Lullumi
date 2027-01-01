import { describe, expect, it } from '@jest/globals';

import { schoolGrades } from '@/words/grades';

import { pagesFor } from './bookPages';
import { bookLengthInfo, bookLengths } from './types';

const ideas = [
  '',
  'a dragon',
  'a shy dragon named Sparkle who loves pancakes',
  'a shy blue dragon named Sparkle with a red hat and a kite who bakes pancakes for the moon',
];

describe('pagesFor', () => {
  it('grows with the child’s grade and the idea’s detail, from the fewest pages to the most', () => {
    for (const length of bookLengths) {
      const { fewest, most } = bookLengthInfo[length];
      const pages = schoolGrades.map((grade) => ideas.map((idea) => pagesFor(length, idea, grade)));
      const rising = (numbers: readonly number[]) => numbers.toSorted((a, b) => a - b);
      for (const byDetail of pages) expect(byDetail).toEqual(rising(byDetail));
      ideas.forEach((_, i) => {
        const byGrade = pages.map((row) => row[i]!);
        expect(byGrade).toEqual(rising(byGrade));
        expect(byGrade[0]).toBeLessThan(byGrade.at(-1)!);
      });
      expect(pages[0]![0]).toBe(fewest);
      expect(pages.at(-1)!.at(-1)).toBe(most);
    }
  });

  it('counts a word said over and over once, and little words not at all', () => {
    expect(pagesFor('long', 'dragon '.repeat(20), '5')).toBe(pagesFor('long', 'a dragon', '5'));
    expect(pagesFor('long', 'the and with her about a story', '5')).toBe(pagesFor('long', '', '5'));
  });
});
