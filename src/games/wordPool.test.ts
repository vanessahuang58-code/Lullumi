import { describe, expect, it } from '@jest/globals';

import { meetPage, type VocabValues } from '@/reading/vocab';

import { poolSize, practicePool } from './wordPool';

const fresh: VocabValues = { met: [], booksRead: 0, askedAt: 0, level: null, wins: 0 };

describe('practicePool', () => {
  it('quizzes word stars and book words before the game’s own words', () => {
    const vocab = meetPage({ ...fresh, level: 3 }, 'The gentle lantern glowed in the meadow.');
    const pool = practicePool({
      vocab,
      bank: [{ word: 'whispered', met: 0 }],
      grade: 2,
    });
    expect(pool).toHaveLength(poolSize);
    expect(pool).toEqual(expect.arrayContaining(['whisper', 'gentle', 'lantern', 'meadow']));
  });

  it('leaves out word stars the child already knows', () => {
    const pool = practicePool({ vocab: fresh, bank: [{ word: 'zzyzx', met: 9 }], grade: 0 });
    expect(pool).not.toContain('zzyzx');
  });

  it('uses the game’s own words before the child has read', () => {
    expect(practicePool({ vocab: fresh, bank: [], grade: 0 })).toHaveLength(poolSize);
  });
});
