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
  it('keeps a saved grade and word stretch', () => {
    expect(ReaderSettings.process({ name: 'Arya', grade: '2', words: 'harder' })).toEqual({
      id: 'reader',
      name: 'Arya',
      grade: '2',
      words: 'harder',
    });
  });

  it('turns the age group and level an older version saved into a grade', () => {
    expect(ReaderSettings.process({ name: 'Arya', age: '6-7', level: 'harder' } as never)).toEqual({
      id: 'reader',
      name: 'Arya',
      grade: '2',
    });
  });

  it('ignores an age it does not know, even one named like an object property', () => {
    expect(ReaderSettings.process({ age: 'constructor' } as never)).toEqual({
      id: 'reader',
      name: '',
    });
  });

  it('drops a grade or stretch this version does not know', () => {
    expect(ReaderSettings.process({ grade: '9', words: 'wild' } as never)).toEqual({
      id: 'reader',
      name: '',
    });
  });
});
