import { describe, expect, it } from '@jest/globals';

import { loadSaved, save } from '@/storage/device';

import {
  Bookmark,
  bookLookOf,
  nameSoundOf,
  pageRestMs,
  pageWaits,
  ReaderSettings,
  saveReaderSettings,
} from './settings';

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
        autopilot: false,
        wordLevel: '2',
        feltInARow: 'many',
        readAloud: 'every',
        readAloudWhat: 'sometimes' as never,
        passLevel: 'close',
        readAloudAtBedtime: 'yes' as never,
      } as never),
    ).toEqual({
      id: 'reader',
      name: 'Arya',
      autopilot: false,
      wordLevel: '2',
      readAloud: 'every',
      passLevel: 'close',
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

describe('pageWaits', () => {
  it('waits on every third page turn for "Sometimes" and every one for "Every page"', () => {
    expect([0, 1, 2, 3, 4].map((turn) => pageWaits('some', turn))).toEqual([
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

describe('pageRestMs', () => {
  it('rests a short page a little and a long page a little more, within bounds', () => {
    expect(pageRestMs('normal', 5)).toBe(1000);
    expect(pageRestMs('normal', 50)).toBe(2000);
    expect(pageRestMs('normal', 400)).toBe(3000);
    expect(pageRestMs('short', 50)).toBe(1000);
    expect(pageRestMs('short', 400)).toBe(1500);
  });

  it('does not rest when the grown-up turns it off', () => {
    expect(pageRestMs('off', 200)).toBe(0);
  });

  it('keeps a saved choice it knows and drops one it does not', () => {
    expect(ReaderSettings.process({ pageRest: 'short' }).pageRest).toBe('short');
    expect(ReaderSettings.process({ pageRest: 'long' as never }).pageRest).toBeUndefined();
  });
});
