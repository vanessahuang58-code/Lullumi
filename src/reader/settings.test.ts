import { describe, expect, it } from '@jest/globals';

import { Bookmark, pageWaits, ReaderSettings } from './settings';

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

describe('pageWaits', () => {
  it('waits on every third page for "Sometimes" and every page for "Every page"', () => {
    expect([0, 1, 2, 3, 4].map((page) => pageWaits('some', page))).toEqual([
      false,
      true,
      false,
      false,
      true,
    ]);
    expect(pageWaits('every', 0)).toBe(true);
    expect(pageWaits('off', 1)).toBe(false);
  });
});
