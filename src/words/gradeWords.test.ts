/// <reference types="node" />

import { readFileSync } from 'fs';
import { join } from 'path';

import { describe, expect, it } from '@jest/globals';

import { starterStories } from '@/stories/starter';
import { storyPages, storyVersion } from '@/stories/starter/reading';

import { schoolGrades, wordGrades, type SchoolGrade, type WordGrade } from './grades';

const wordsDir = join(__dirname, '../../data/words');

interface Row {
  readonly word: string;
  readonly grade: WordGrade;
  readonly tag: string;
}

const rows: readonly Row[] = readFileSync(join(wordsDir, 'grade-words.tsv'), 'utf8')
  .trim()
  .split('\n')
  .slice(1)
  .map((line) => {
    const [word, grade, , tag] = line.split('\t');
    return { word: word!, grade: grade as WordGrade, tag: tag ?? '' };
  });

/** Each word's grade, counted from 0 for kindergarten; stretch words are a grade past 5th. */
const gradeOf = new Map(
  rows.map((row) => [
    row.word,
    row.tag === 'stretch' ? wordGrades.length : wordGrades.indexOf(row.grade),
  ]),
);

/** A child's grade counted like `gradeOf`; preschoolers count as kindergarten. */
function childGrade(grade: SchoolGrade): number {
  return grade === 'pre' ? 0 : wordGrades.indexOf(grade);
}

/** New words in a grade, not counting sight words, easy one-syllable words or stretch words. */
function countedIn(grade: WordGrade): number {
  return rows.filter((row) => row.grade === grade && row.tag === '').length;
}

/** The words of a hand-made list in data/words/hand/, without its comment lines. */
function handWords(file: string): readonly string[] {
  return readFileSync(join(wordsDir, 'hand', file), 'utf8')
    .split('\n')
    .filter((line) => !line.startsWith('#'))
    .flatMap((line) => line.split(/\s+/))
    .filter(Boolean);
}

/**
 * The listed words of some story text, lowercase. Names (words the text only
 * ever capitalizes, like Benny or Prickles) and made-up sounds are left out.
 */
function listedWords(text: string): readonly string[] {
  const tokens = text.match(/[A-Za-z’']+/g) ?? [];
  const seenLowercase = new Set(tokens.filter((token) => token === token.toLowerCase()));
  return tokens
    .filter((token) => seenLowercase.has(token.toLowerCase()))
    .map((token) => token.toLowerCase().replace(/’/g, "'").replace(/'s$/, ''))
    .map((word) => (gradeOf.has(word) ? word : word.replace(/'/g, '')))
    .filter((word) => gradeOf.has(word));
}

describe('grade words', () => {
  it('lists each word once, with a known grade and tag', () => {
    expect(new Set(rows.map((row) => row.word)).size).toBe(rows.length);
    for (const row of rows) {
      expect(wordGrades).toContain(row.grade);
      expect(['', 'sight', 'easy', 'stretch']).toContain(row.tag);
    }
  });

  it('tags one-syllable words as easy and longer ones not', () => {
    const tagOf = new Map(rows.map((row) => [row.word, row.tag]));
    for (const word of ['baked', 'asked', 'cakes', 'called', 'hole', 'tongue', "aren't"]) {
      expect([word, tagOf.get(word)]).toEqual([word, 'easy']);
    }
    // Words of two or more syllables that the vowel rules once miscounted.
    const multiSyllable = ['wanted', 'boxes', 'tickled', 'table', 'rescue', 'ragged', 'maybe'];
    for (const word of [...multiSyllable, 'hundred', 'playing', 'trying']) {
      expect([word, tagOf.get(word)]).not.toEqual([word, 'easy']);
    }
  });

  it('keeps rare forms of early words for 2nd grade', () => {
    expect(['beaning', 'calendared'].map((word) => gradeOf.get(word))).toEqual([2, 2]);
  });

  it('has over 10,000 words by the end of 1st grade, not counting sight or easy words', () => {
    expect(countedIn('K') + countedIn('1')).toBeGreaterThan(10_000);
  });

  it('adds over 10,000 new words in each grade from 2nd to 5th', () => {
    for (const grade of ['2', '3', '4', '5'] as const) {
      expect(countedIn(grade)).toBeGreaterThan(10_000);
    }
  });

  it('leaves out every kept-out word', () => {
    expect(handWords('kept-out.txt').filter((word) => gradeOf.has(word))).toEqual([]);
  });

  it('leaves out words built on a long kept-out word, unless kept-in.txt allows them', () => {
    // 7 mirrors MIN_FAMILY_PART_LENGTH in scripts/words/build_grade_words.py. The LDNOOBW list
    // is not in the repo, so this checks the hand list's part of the rule.
    const longKeptOut = handWords('kept-out.txt').filter((word) => word.length >= 7);
    const keptIn = new Set(handWords('kept-in.txt'));
    const leaks = rows
      .map((row) => row.word)
      .filter((word) => !keptIn.has(word) && longKeptOut.some((bad) => word.includes(bad)));
    expect(leaks).toEqual([]);
  });

  it('keeps every hand-picked kindergarten and 1st grade word in that grade or earlier', () => {
    const lists = [
      ['kindergarten.txt', 'K'],
      ['first-grade.txt', '1'],
      ['first-grade-more.txt', '1'],
    ] as const;
    for (const [file, grade] of lists) {
      // A hand word the safety filters keep out (ugly, bomb) has no grade, which is fine.
      const tooLate = handWords(file).filter(
        (word) => gradeOf.has(word) && gradeOf.get(word)! > childGrade(grade),
      );
      expect(tooLate).toEqual([]);
    }
  });

  describe.each(starterStories.map((story) => [story.title, story] as const))('%s', (_, story) => {
    it.each(schoolGrades)('reads at grade %s with almost no words two grades above', (grade) => {
      const words = listedWords(storyPages(story, storyVersion(grade, 'right'), '').join(' '));
      // Words one grade up are new words to learn; two or more grades up are too hard.
      const tooHard = words.filter((word) => gradeOf.get(word)! >= childGrade(grade) + 2);
      // About 1 word in 20 too hard (rounded up) is fine; more makes the book a struggle.
      const allowed = Math.ceil(words.length / 20);
      expect(tooHard.length <= allowed ? [] : tooHard).toEqual([]);
    });
  });
});
