import { describe, expect, it } from '@jest/globals';

import { loadSaved, save } from '@/storage/device';

import {
  Bookmark,
  bookLengthOf,
  bookLookOf,
  getOpenBooks,
  letGoOfOpenBook,
  nameSoundOf,
  ReaderSettings,
  savePlace,
  saveReaderSettings,
} from './settings';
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
  it('keeps each book open until it is finished, the last one read first', async () => {
    const left = { picks: [], optional: false, mood: 'daytime' } as const;
    await savePlace({ ...left, id: 'a', page: 3 });
    await savePlace({ ...left, id: 'b', page: 2, optional: true });
    await savePlace({ ...left, id: 'a', page: 4 });
    const [a, b] = [
      { book: 'a', page: 4, optional: false, mood: 'daytime' },
      { book: 'b', page: 2, optional: true, mood: 'daytime' },
    ];
    expect((await getOpenBooks()).books).toEqual([a, b]);
    await savePlace({ ...left, id: 'a', page: 0 });
    expect((await getOpenBooks()).books).toEqual([b]);
    await letGoOfOpenBook({ book: 'b' });
    expect((await getOpenBooks()).books).toEqual([]);
  });
});

describe('how to say the name', () => {
  const nameSound = { name: 'Lia', sound: 'leah' };

  it('is kept for the name it was picked for, and no other', () => {
    expect(ReaderSettings.process({ name: 'Lia', nameSound }).nameSound).toEqual(nameSound);
    expect(nameSoundOf({ name: ' Lia ', nameSound })).toBe('leah');
    expect(nameSoundOf({ name: 'Liam', nameSound })).toBeUndefined();
    expect(nameSoundOf({ name: 'Lia', nameSound: null })).toBeUndefined();
  });

  it.each(['leah', { name: 'Lia' }, { name: 'Lia', sound: '../x' }, null])(
    'drops a saved value that is not one (%j)',
    (saved) => {
      expect(ReaderSettings.process({ nameSound: saved } as never)).not.toHaveProperty('nameSound');
    },
  );
});

describe('how books look', () => {
  it('goes by the grade until a grown-up picks', () => {
    expect(bookLookOf({ bookLook: null, grade: '2' })).toBe('picture');
    expect(bookLookOf({ bookLook: null, grade: '3' })).toBe('open');
    expect(bookLookOf({ bookLook: 'picture', grade: '5' })).toBe('picture');
    expect(bookLookOf({ bookLook: 'chapter', grade: 'K' })).toBe('chapter');
  });

  it('drops a saved look this version doesn’t know', () => {
    expect(ReaderSettings.process({ bookLook: 'scroll' } as never)).not.toHaveProperty('bookLook');
    expect(ReaderSettings.process({ bookLook: 'open' }).bookLook).toBe('open');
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
    const echo = { echoWait: 'longer', echoExplained: true } as const;
    expect(ReaderSettings.process(echo)).toEqual({ id: 'reader', name: '', ...echo });
    expect(ReaderSettings.process({ echoWait: 9, echoExplained: 1 } as never)).toEqual({
      id: 'reader',
      name: '',
    });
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
        autopilot: false,
        wordLevel: '2',
        feltInARow: 'many',
        pageWait: 'sometimes' as never,
        echoWait: 'longer',
      } as never),
    ).toEqual({
      id: 'reader',
      name: 'Arya',
      autopilot: false,
      wordLevel: '2',
      echoWait: 'longer',
    });
  });
});

describe('saveReaderSettings', () => {
  it('starts the word level over for a new grade, and keeps it for anything else', async () => {
    save('reader-settings', { name: 'Mia', grade: '1', wordLevel: '3', feltInARow: 2 });
    await saveReaderSettings({ name: 'Mia Rose', grade: '1', words: 'right' });
    expect(loadSaved('reader-settings')).toMatchObject({ wordLevel: '3', feltInARow: 2 });
    await saveReaderSettings({ grade: '2' });
    expect(loadSaved('reader-settings')).toMatchObject({ wordLevel: null, feltInARow: 0 });
  });
});

describe('pageWait', () => {
  it('is on until a grown-up turns it off', () => {
    expect(new ReaderSettings().pageWait).toBe(true);
    expect(ReaderSettings.process({ pageWait: false }).pageWait).toBe(false);
    expect(ReaderSettings.process({ pageWait: 'no' as never })).not.toHaveProperty('pageWait');
  });
});

describe('bookLengthOf', () => {
  it('is short for the youngest until the family picks', () => {
    expect(bookLengthOf({ bookLength: null, grade: 'K' })).toBe('short');
    expect(bookLengthOf({ bookLength: null, grade: '1' })).toBe('medium');
    expect(bookLengthOf({ bookLength: 'long', grade: 'pre' })).toBe('long');
  });
});
