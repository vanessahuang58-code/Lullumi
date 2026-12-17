import { describe, expect, it } from '@jest/globals';

import { Bookmark } from './settings';

describe('Bookmark', () => {
  it('keeps a saved place, reading unanswered questions as not yet', () => {
    expect(Bookmark.process({ id: 'b', step: 9, picks: [1, null as never] })).toEqual({
      id: 'b',
      step: 9,
      picks: [1, -1],
    });
  });

  it.each([
    { step: '9' },
    { step: -1, picks: [] },
    { step: 9, picks: 'x' },
    { step: 9, picks: ['a'] },
    {},
  ])('starts from the cover when the saved place is unreadable (%j)', (saved) => {
    expect(Bookmark.process({ id: 'b', ...saved } as never)).toEqual({
      id: 'b',
      step: 0,
      picks: [],
    });
  });
});
