import { describe, expect, it } from '@jest/globals';

import {
  isNameWord,
  isNewWord,
  noteFor,
  plainWord,
  partInWord,
  soundParts,
  spokenWord,
  tokens,
} from './words';

describe('tokens', () => {
  it('keeps punctuation on the printed word and drops it from the plain word', () => {
    expect(tokens('“Plink!” A star’s glow.')).toEqual([
      { text: '“Plink!”', word: 'plink' },
      { text: 'A', word: 'a' },
      { text: 'star’s', word: "star's" },
      { text: 'glow.', word: 'glow' },
    ]);
  });

  it('keeps the line breaks of a poem, but none before its first word', () => {
    expect(tokens('\nHush, moon,\nhush.\n\nGoodnight!')).toEqual([
      { text: 'Hush,', word: 'hush' },
      { text: 'moon,', word: 'moon' },
      { text: 'hush.', word: 'hush', breaks: 1 },
      { text: 'Goodnight!', word: 'goodnight', breaks: 2 },
    ]);
  });

  it('keeps letters beyond a to z and joins hyphenated words', () => {
    expect(plainWord('Zoë,')).toBe('zoë');
    expect(plainWord('brand-new')).toBe('brandnew');
  });

  it('makes a lone dash an empty word', () => {
    expect(plainWord('—')).toBe('');
  });
});

describe('soundParts', () => {
  it.each([
    ['window', ['win', 'dow']],
    ['garden', ['gar', 'den']],
    ['tiny', ['ti', 'ny']],
    ['sparkly', ['spark', 'ly']],
    ['falling', ['fall', 'ing']],
    ['sparkling', ['spark', 'ling']],
    ['twinkle', ['twin', 'kle']],
    ['monster', ['mon', 'ster']],
    ['lantern', ['lan', 'tern']],
    ['dinosaur', ['di', 'no', 'saur']],
    ['butterfly', ['but', 'ter', 'fly']],
    ['giant', ['gi', 'ant']],
    ['smiles', ['smiles']],
    ['star', ['star']],
    ['rain', ['rain']],
    ['pocket', ['pock', 'et']],
    ['stopped', ['stopped']],
    ['dances', ['dan', 'ces']],
    ['wanted', ['wan', 'ted']],
    ['giggled', ['gig', 'gled']],
    ['invitation', ['in', 'vi', 'ta', 'tion']],
    ['special', ['spe', 'cial']],
    ['quacking', ['quack', 'ing']],
    ['queue', ['queue']],
    ['someone', ['some', 'one']],
    ['sometimes', ['some', 'times']],
    ['somersault', ['so', 'mer', 'sault']],
  ])('splits %s', (word, parts) => {
    expect(soundParts(word)).toEqual(parts);
  });
});

describe('partInWord', () => {
  it('keeps a part apart from the same letters in other words', () => {
    expect(partInWord(['down', 'town'], 0)).toBe('[down]town');
    expect(partInWord(['win', 'dow'], 1)).toBe('win[dow]');
  });
});

describe('noteFor', () => {
  it('finds the meaning of a base word for its other forms', () => {
    expect(noteFor('floating')).toEqual({ kind: 'meaning', text: noteText('float') });
    expect(noteFor('stars')).toEqual({ kind: 'meaning', text: noteText('star') });
    expect(noteFor('hopping')).toEqual({ kind: 'meaning', text: noteText('hop') });
  });

  it('calls a common word a sight word', () => {
    expect(noteFor('the')).toEqual({ kind: 'sight' });
  });

  it('has no note for a word it does not know', () => {
    expect(noteFor('zzyzx')).toEqual({ kind: 'none' });
  });
});

describe('isNewWord', () => {
  it('marks longer words with a meaning, not sight words or unknown ones', () => {
    expect(isNewWord('sparkly')).toBe(true);
    expect(isNewWord('the')).toBe(false);
    expect(isNewWord('zzyzx')).toBe(false);
  });
});

function noteText(word: string) {
  const note = noteFor(word);
  return note.kind === 'meaning' ? note.text : '';
}

describe('spokenWord', () => {
  it('keeps the word as printed, without the marks around it', () => {
    expect(spokenWord('“Brand-new,”')).toBe('Brand-new');
  });
});

describe('isNameWord', () => {
  it('knows every part of the name, and the name’s possessive', () => {
    expect(isNameWord('mary', 'Mary-Kate')).toBe(true);
    expect(isNameWord('kate', 'Mary-Kate')).toBe(true);
    expect(isNameWord('marykate', 'Mary-Kate')).toBe(true);
    expect(isNameWord("ann's", 'Mary Ann')).toBe(true);
    expect(isNameWord('lantern', 'Mary Ann')).toBe(false);
  });
});
