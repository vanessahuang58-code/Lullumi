import { beforeEach, describe, expect, it } from '@jest/globals';

import { finishLevel, getLearning, Learning, savePlace, winPrize } from './progress';

const book = 'fox';
const now = async () => Learning.fromJS(await getLearning());

describe('learning progress', () => {
  beforeEach(() => localStorage.clear());

  it('keeps each level’s own place, and starts a finished one over', async () => {
    await savePlace({ book, level: 'few', page: 4 });
    await savePlace({ book, level: 'hard', page: 2 });
    await finishLevel({ book, level: 'few' });
    const learning = await now();
    expect(learning.placeIn(book, 'few')).toBe(0);
    expect(learning.placeIn(book, 'hard')).toBe(2);
    expect(learning.isDone(book, 'few')).toBe(true);
    expect(learning.isDone(book, 'hard')).toBe(false);
  });

  it('gives a book’s prize once', async () => {
    await winPrize({ book });
    await winPrize({ book });
    expect((await now()).prizes).toEqual([book]);
  });
});
