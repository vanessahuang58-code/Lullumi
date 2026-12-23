import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import collectedClouds from '@/stories/starter/collected-clouds';
import nightTheStarsFellDown from '@/stories/starter/night-the-stars-fell-down';

import {
  canSave,
  getWordBank,
  meetSavedWords,
  meetWords,
  storiesWithWords,
  toggleSavedWord,
  toggleWord,
  WordBank,
} from './wordBank';

describe('toggleWord', () => {
  it('saves a new word first and takes a saved word out', () => {
    const saved = toggleWord([{ word: 'giant', met: 2 }], 'jar');
    expect(saved).toEqual([
      { word: 'jar', met: 0 },
      { word: 'giant', met: 2 },
    ]);
    expect(toggleWord(saved, 'giant')).toEqual([{ word: 'jar', met: 0 }]);
  });
});

describe('meetWords', () => {
  it('counts each saved word on the page once', () => {
    const words = [
      { word: 'giant', met: 0 },
      { word: 'jar', met: 1 },
    ];
    expect(meetWords(words, 'The giant, the giant and the moon.')).toEqual([
      { word: 'giant', met: 1 },
      { word: 'jar', met: 1 },
    ]);
  });

  it('keeps the same list when no saved word is on the page', () => {
    const words = [{ word: 'giant', met: 0 }];
    expect(meetWords(words, 'A little star.')).toBe(words);
  });
});

describe('storiesWithWords', () => {
  it('puts the story with the most saved words first and leaves out stories with none', () => {
    const found = storiesWithWords(
      ['lantern', 'keeper', 'jars', 'zzyzx'],
      [collectedClouds, nightTheStarsFellDown],
    );
    expect(found.map((match) => match.story.id)).toEqual([
      'night-the-stars-fell-down',
      'collected-clouds',
    ]);
    expect(found[0]!.words).toEqual(expect.arrayContaining(['lantern', 'keeper']));
    expect(storiesWithWords(['zzyzx'], [collectedClouds])).toEqual([]);
  });
});

describe('WordBank', () => {
  it('drops saved words it cannot read', () => {
    expect(
      WordBank.process({
        words: [{ word: 'giant', met: 2 }, { word: '', met: 0 }, { word: 'jar' }, 'x'] as never,
      }),
    ).toEqual({ id: 'word-bank', words: [{ word: 'giant', met: 2 }] });
  });
});

describe('saving word stars', () => {
  beforeEach(() => localStorage.clear());

  it('changes the bank as saved, so two changes in a row both stick', async () => {
    await toggleSavedWord('moon');
    await toggleSavedWord('lantern');
    await meetSavedWords('The moon rose.');
    expect((await getWordBank()).words).toEqual([
      { word: 'lantern', met: 0 },
      { word: 'moon', met: 1 },
    ]);
  });

  it('leaves the saved bank alone on a page with none of its words', async () => {
    await toggleSavedWord('moon');
    const write = jest.spyOn(Storage.prototype, 'setItem');
    await meetSavedWords('The sun rose.');
    expect(write).not.toHaveBeenCalled();
    write.mockRestore();
  });
});

describe('canSave', () => {
  it('saves story words but not sight words or any part of the child’s name', () => {
    expect(canSave('lantern', 'Mary Ann')).toBe(true);
    expect(canSave('the', 'Mary Ann')).toBe(false);
    expect(canSave('mary', 'Mary Ann')).toBe(false);
    expect(canSave("ann's", 'Mary Ann')).toBe(false);
  });
});
