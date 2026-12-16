/// <reference types="node" />

import { readFileSync } from 'fs';
import { join } from 'path';

import { describe, expect, it } from '@jest/globals';

import { starterStories, storyPages, storyVersion } from '@/stories/starter';

import { schoolGrades, type WordGrade } from './grades';

const wordsDir = join(__dirname, '../../data/words');
const wordGrades: readonly WordGrade[] = ['K', '1', '2', '3', '4', '5'];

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
  rows.map((row) => [row.word, row.tag === 'stretch' ? 6 : wordGrades.indexOf(row.grade)]),
);

/** New words in a grade, not counting sight words, easy one-syllable words or stretch words. */
function countedIn(grade: WordGrade): number {
  return rows.filter((row) => row.grade === grade && row.tag === '').length;
}

/**
 * The listed words of some story text, lowercase. Names (words the text only
 * ever capitalizes, like Benny or Prickles) and made-up sounds are left out.
 */
function listedWords(text: string): readonly string[] {
  const tokens = text.match(/[A-Za-z’']+/g) ?? [];
  const lowercase = new Set(tokens.filter((token) => token === token.toLowerCase()));
  return tokens
    .filter((token) => lowercase.has(token.toLowerCase()))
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

  it('reaches 10,000 words by 1st grade, and each later grade adds over 10,000', () => {
    expect(rows.filter((row) => row.grade === 'K' || row.grade === '1').length).toBeGreaterThan(
      10_000,
    );
    for (const grade of ['2', '3', '4', '5'] as const) {
      expect(countedIn(grade)).toBeGreaterThan(10_000);
    }
  });

  it('leaves out every kept-out word', () => {
    const keptOut = readFileSync(join(wordsDir, 'hand/kept-out.txt'), 'utf8')
      .split('\n')
      .filter((line) => !line.startsWith('#'))
      .flatMap((line) => line.split(/\s+/))
      .filter(Boolean);
    expect(keptOut.filter((word) => gradeOf.has(word))).toEqual([]);
  });

  describe.each(starterStories.map((story) => [story.title, story] as const))('%s', (_, story) => {
    it.each(schoolGrades)('reads at grade %s with almost no words two grades above', (grade) => {
      const words = listedWords(storyPages(story, storyVersion(grade, 'right'), '').join(' '));
      const ceiling = Math.max(schoolGrades.indexOf(grade) - 1, 0) + 1;
      const tooHard = words.filter((word) => gradeOf.get(word)! > ceiling);
      // A few new words help a child grow; more than 1 in 20 makes the page a struggle.
      if (tooHard.length > Math.ceil(words.length * 0.05)) expect(tooHard).toEqual([]);
    });
  });
});
