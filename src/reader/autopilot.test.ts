import { describe, expect, it } from '@jest/globals';

import type { Feel } from '@/reading/vocab';

import { grow, wordGradeOf, type Growing } from './autopilot';

const mia: Growing = { grade: '1', words: 'right', wordLevel: null, feltInARow: 0 };

function after(reader: Growing, ...books: readonly Feel[]): Growing {
  return books.reduce((now, how) => ({ ...now, ...grow(now, how) }), reader);
}

describe('Autopilot', () => {
  it('moves the words up a grade after three easy books in a row, not sooner', () => {
    expect(wordGradeOf(after(mia, 'easy', 'easy'))).toBe('1');
    expect(wordGradeOf(after(mia, 'easy', 'easy', 'easy'))).toBe('2');
    expect(wordGradeOf(after(mia, 'easy', 'easy', 'easy', 'easy', 'easy'))).toBe('2');
  });

  it('moves the words down a grade after two tricky books in a row', () => {
    expect(wordGradeOf(after(mia, 'tricky'))).toBe('1');
    expect(wordGradeOf(after(mia, 'tricky', 'tricky'))).toBe('K');
  });

  it('starts counting over when a book is just right, or feels the other way', () => {
    expect(wordGradeOf(after(mia, 'easy', 'easy', 'right', 'easy'))).toBe('1');
    expect(wordGradeOf(after(mia, 'easy', 'easy', 'tricky', 'easy'))).toBe('1');
    expect(wordGradeOf(after(mia, 'tricky', 'easy', 'tricky'))).toBe('1');
  });

  it('starts from the easier or harder words a grown-up picked, and keeps the child’s grade', () => {
    const grown = after({ ...mia, words: 'harder' }, 'easy', 'easy', 'easy');
    expect(wordGradeOf(grown)).toBe('3');
    expect(grown.grade).toBe('1');
  });

  it('stays within preschool and 5th grade', () => {
    expect(wordGradeOf(after({ ...mia, grade: 'pre' }, 'tricky', 'tricky'))).toBe('pre');
    expect(wordGradeOf(after({ ...mia, grade: '5' }, 'easy', 'easy', 'easy'))).toBe('5');
  });
});
