import { describe, expect, it } from '@jest/globals';

import { Bookmark, getOpenBook, pageWaits, ReaderSettings, savePlace } from './settings';
import { pagesBeforeRest } from './steps';

describe('Bookmark', () => {
  it('keeps a saved place, reading unanswered questions as not yet', () => {
    expect(Bookmark.process({ id: 'b', page: 9, picks: [1, null as never] })).toEqual({
      id: 'b',
      page: 9,
      picks: [1, -1],
    });
  });

  it('reads the step an older version saved as the page after the rest moment', () => {
    const old = { id: 'b', step: 11, picks: [0] };
    expect(Bookmark.process(old)).toEqual({ id: 'b', page: pagesBeforeRest, picks: [0] });
  });

  it.each([
    { page: '9' },
    { page: -1, picks: [] },
    { page: 9, picks: 'x' },
    { page: 9, picks: ['a'] },
    {},
  ])('starts from the cover when the saved place is unreadable (%j)', (saved) => {
    expect(Bookmark.process({ id: 'b', ...saved } as never)).toEqual({
      id: 'b',
      page: 0,
      picks: [],
    });
  });
});

describe('savePlace', () => {
  const left = { picks: [], optional: false };
  const waiting = async () => (await getOpenBook()).book;

  it('keeps a book waiting until that book is finished', async () => {
    await savePlace({ ...left, id: 'a', page: 3 });
    expect(await waiting()).toBe('a');
    // Neither a reread nor finishing another book takes its place.
    await savePlace({ ...left, id: 'b', page: 2, optional: true });
    await savePlace({ ...left, id: 'b', page: 0, optional: true });
    expect(await waiting()).toBe('a');
    await savePlace({ ...left, id: 'a', page: 0 });
    expect(await waiting()).toBe('');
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

  it('reads an age saved with no level, or a level it does not know, as the simple version', () => {
    const grade = { id: 'reader', name: '', grade: '1' };
    expect(ReaderSettings.process({ age: '6-7' } as never)).toEqual(grade);
    expect(ReaderSettings.process({ age: '6-7', level: 'toString' } as never)).toEqual(grade);
  });

  it('ignores an age it does not know, even one named like an object property', () => {
    expect(ReaderSettings.process({ age: 'constructor' } as never)).toEqual({
      id: 'reader',
      name: '',
    });
  });

  it('keeps how to repeat after the storyteller, and drops answers it does not know', () => {
    const echo = { echoSize: 'one', echoWait: 'longer', echoAsked: true } as const;
    expect(ReaderSettings.process(echo)).toEqual({ id: 'reader', name: '', ...echo });
    expect(ReaderSettings.process({ echoSize: 'all', echoWait: 9, echoAsked: 1 } as never)).toEqual(
      { id: 'reader', name: '' },
    );
  });

  it('drops easier or harder words a grade has no version for', () => {
    expect(ReaderSettings.process({ grade: 'pre', words: 'easier' })).toEqual({
      id: 'reader',
      name: '',
      grade: 'pre',
    });
    expect(ReaderSettings.process({ grade: '5', words: 'harder' })).toEqual({
      id: 'reader',
      name: '',
      grade: '5',
    });
  });

  it('drops a grade or stretch this version does not know', () => {
    expect(ReaderSettings.process({ grade: '9', words: 'wild' } as never)).toEqual({
      id: 'reader',
      name: '',
    });
  });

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
