import { describe, expect, it } from '@jest/globals';

import { schoolGrades } from '@/words/grades';

import { isLocked, spookyBooks, SpookyBooks } from './spooky';

describe('isLocked', () => {
  it('locks every spooky book below 3rd grade', () => {
    for (const book of spookyBooks) {
      expect(schoolGrades.filter((grade) => isLocked(book, grade, []))).toEqual([
        'pre',
        'K',
        '1',
        '2',
      ]);
    }
  });

  it('opens only the book a grown-up opened', () => {
    const opened = ['thirteenth-stair'];
    expect(isLocked('thirteenth-stair', 'K', opened)).toBe(false);
    expect(isLocked('bell-under-the-lake-1', 'K', opened)).toBe(true);
  });

  it('never locks another book', () => {
    expect(isLocked('night-bakery', 'pre', [])).toBe(false);
  });
});

describe('SpookyBooks', () => {
  it('locks the books again when the saved value can’t be read', () => {
    const unreadable = { opened: 'thirteenth-stair' as unknown as string[] };
    expect(SpookyBooks.process(unreadable).opened).toEqual([]);
  });
});
