import { describe, expect, it } from '@jest/globals';

import { Bookmark, ReaderSettings } from './settings';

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

describe('ReaderSettings', () => {
  it('keeps saved reading help and drops values it does not know', () => {
    expect(
      ReaderSettings.process({
        name: 'Arya',
        wordHelp: false,
        readAloud: 'every',
        readAloudWhat: 'sometimes' as never,
        passLevel: 'close',
        readAloudAtBedtime: 'yes' as never,
      }),
    ).toEqual({
      id: 'reader',
      name: 'Arya',
      wordHelp: false,
      readAloud: 'every',
      passLevel: 'close',
    });
  });
});
