import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

import { meanings, storyNames } from './meanings';
import type { SavedWord } from './wordBank';
import { baseWord, isNameWord, isSightWord, soundParts, tokens } from './words';

/**
 * The child's words: every word with a meaning they met in a book they read,
 * how many books they finished, and their word level. The word games quiz
 * these words, at that level, so a game never asks a word out of nowhere.
 */

/** A word the child met in their books, by its listed form ("float" for "floating"). */
export interface MetWord {
  readonly word: string;
  /** Pages with the word the child has read. */
  readonly times: number;
}

/** How a book felt to the child, asked at the end of each book. */
export type Feel = 'easy' | 'right' | 'tricky';

/** The hardest word level: long words with four or more beats. */
export const topLevel = 8;

/** Books between "How was that book?" questions. */
export const askEvery = 1;

/** Practice words Lumi picks for the word stars after the first "How was that book?". */
export const starterCount = 10;

/** The most words a book that felt too hard adds to the word stars. */
export const hardWordCount = 5;

export class Vocab extends Entity {
  readonly id = 'vocab';
  readonly met: readonly MetWord[] = [];
  readonly booksRead: number = 0;
  /** `booksRead` when the child last said how a book felt. */
  readonly askedAt: number = 0;
  /** How hard the quizzed words are, 0 to `topLevel`; unset until a grade or answer sets it. */
  readonly level: number | null = null;
  /** Winning game rounds in a row. */
  readonly wins: number = 0;

  static override key = 'Vocab';

  /** Keeps only values this version of the app understands. */
  static override process(input: Partial<Vocab>): Partial<Vocab> {
    const count = (value: unknown) =>
      Number.isInteger(value) && (value as number) >= 0 ? (value as number) : 0;
    const met = Array.isArray(input.met) ? input.met : [];
    return {
      id: 'vocab',
      met: met.filter(
        (entry): entry is MetWord =>
          typeof entry?.word === 'string' &&
          Object.hasOwn(meanings, entry.word) &&
          count(entry.times) > 0,
      ),
      booksRead: count(input.booksRead),
      askedAt: count(input.askedAt),
      level: Number.isInteger(input.level) ? clampLevel(input.level as number) : null,
      wins: count(input.wins),
    };
  }
}

/** The saved values, without the id. */
export type VocabValues = Pick<Vocab, 'met' | 'booksRead' | 'askedAt' | 'level' | 'wins'>;

const savedName = 'vocab';

export const getVocab = new Endpoint(
  async () => ({ id: 'vocab', ...loadSaved<Partial<VocabValues>>(savedName) }),
  { schema: Vocab, name: 'getVocab' },
);

export const saveVocab = new Endpoint(
  async (vocab: VocabValues) => {
    save(savedName, vocab);
    return { id: 'vocab', ...vocab };
  },
  { schema: Vocab, name: 'saveVocab', sideEffect: true },
);

/** Counts the practice words on a page the child read. */
export const countWordsMet = new Endpoint(
  async (pageText: string) => saveNext((vocab) => meetPage(vocab, pageText)),
  { schema: Vocab, name: 'countWordsMet', sideEffect: true },
);

/** Counts a book the child read to the end. */
export const countBookRead = new Endpoint(async () => saveNext(finishBook), {
  schema: Vocab,
  name: 'countBookRead',
  sideEffect: true,
});

/** Changes the vocab as last saved, rather than a page's copy of it, so two quick changes both stick. */
function saveNext(change: (vocab: VocabValues) => VocabValues) {
  const saved = {
    ...new Vocab(),
    ...Vocab.process({ ...loadSaved<Partial<VocabValues>>(savedName) }),
  };
  const next = vocabValues(change(vocabValues(saved)));
  save(savedName, next);
  return { id: 'vocab', ...next };
}

/** Just the saved values of a vocab, to change and save again. */
export function vocabValues({ met, booksRead, askedAt, level, wins }: VocabValues): VocabValues {
  return { met, booksRead, askedAt, level, wins };
}

function clampLevel(level: number): number {
  return Math.min(topLevel, Math.max(0, level));
}

/** The word level a school grade starts at, from kindergarten (0) to 5th grade (5). */
export function startLevel(grade: number): number {
  return [0, 1, 2, 4, 5, 6][grade] ?? 0;
}

/** The child's word level: the saved one, or where their grade starts. */
export function levelOf(vocab: VocabValues, grade: number): number {
  return vocab.level ?? startLevel(grade);
}

/**
 * How hard a word is to read, from 0 ("cat") to `topLevel`
 * ("constellation"): two steps for each beat past the first, and one more
 * each for six and for nine letters.
 */
export function difficulty(word: string): number {
  const beats = soundParts(word).length;
  return clampLevel(2 * (beats - 1) + (word.length >= 6 ? 1 : 0) + (word.length >= 9 ? 1 : 0));
}

/** Whether a word is one to practice: it has a meaning, and isn't a name or a sight word. */
export function isPracticeWord(word: string): boolean {
  return (
    Object.hasOwn(meanings, word) &&
    !Object.hasOwn(storyNames, word) &&
    !isSightWord(word) &&
    word.length > 2
  );
}

/** The vocab after the child reads a page: each practice word on it is met once more. */
export function meetPage(vocab: VocabValues, pageText: string): VocabValues {
  const onPage = new Set<string>();
  for (const { word } of tokens(pageText)) {
    if (isSightWord(word)) continue;
    const base = baseWord(word);
    if (base !== undefined && isPracticeWord(base)) onPage.add(base);
  }
  if (onPage.size === 0) return vocab;
  const met = vocab.met.map((entry) =>
    onPage.delete(entry.word) ? { ...entry, times: entry.times + 1 } : entry,
  );
  // Words met for the first time go last, so the list keeps the order words were met in.
  for (const word of onPage) met.push({ word, times: 1 });
  return { ...vocab, met };
}

/** The vocab after the child finishes a book. */
export function finishBook(vocab: VocabValues): VocabValues {
  return { ...vocab, booksRead: vocab.booksRead + 1 };
}

/** Whether the end of this book asks "How was that book?". */
export function asksHowItFelt(vocab: VocabValues): boolean {
  return vocab.booksRead - vocab.askedAt >= askEvery;
}

/**
 * The vocab after the child says how a book felt: easy moves their words up a
 * level, tricky moves them down one.
 */
export function feel(vocab: VocabValues, grade: number, how: Feel): VocabValues {
  const step = how === 'easy' ? 1 : how === 'tricky' ? -1 : 0;
  return {
    ...vocab,
    askedAt: vocab.booksRead,
    level: clampLevel(levelOf(vocab, grade) + step),
    wins: 0,
  };
}

/** Whether a game round counts as won: every question right on the first or second try. */
export function wonRound(right: number, of: number): boolean {
  return right >= of;
}

/** Wins in a row that move the child up to harder words. */
export const winsToLevelUp = 2;

/**
 * The vocab after a word game round. Two wins in a row bring harder words; a
 * round with half or fewer right eases back a level. The child never sees the
 * level, only the words.
 */
export function afterRound(
  vocab: VocabValues,
  grade: number,
  right: number,
  of: number,
): VocabValues {
  const level = levelOf(vocab, grade);
  if (wonRound(right, of)) {
    const wins = vocab.wins + 1;
    return wins >= winsToLevelUp
      ? { ...vocab, level: clampLevel(level + 1), wins: 0 }
      : { ...vocab, level, wins };
  }
  if (right * 2 <= of) return { ...vocab, level: clampLevel(level - 1), wins: 0 };
  return { ...vocab, level, wins: 0 };
}

/**
 * The child's met words at most `within` levels from theirs, closest first,
 * and among those the ones met most. `skip` leaves out words already picked.
 */
export function wordsAtLevel(
  vocab: VocabValues,
  level: number,
  { within = 1, skip = new Set<string>() }: { within?: number; skip?: ReadonlySet<string> } = {},
): readonly string[] {
  return vocab.met
    .filter((entry) => !skip.has(entry.word) && isPracticeWord(entry.word))
    .map((entry) => ({ ...entry, off: Math.abs(difficulty(entry.word) - level) }))
    .filter((entry) => entry.off <= within)
    .sort((a, b) => a.off - b.off || b.times - a.times)
    .map((entry) => entry.word);
}

/**
 * Up to `starterCount` words for the word stars to start with, from the
 * child's books at their level, so they have words to practice even if
 * they never save one. Words already saved count toward the ten.
 */
export function starterWords(
  vocab: VocabValues,
  grade: number,
  bank: readonly SavedWord[],
): readonly SavedWord[] {
  const room = starterCount - bank.length;
  if (room <= 0) return bank;
  const saved = new Set(bank.map((entry) => entry.word));
  // A little wider than the games, so a short reading history still fills the ten.
  const picked = wordsAtLevel(vocab, levelOf(vocab, grade), { within: 2, skip: saved }).slice(
    0,
    room,
  );
  return [...bank, ...picked.map((word) => ({ word, met: 0 }))];
}

/**
 * The word stars after a book felt too hard: up to `hardWordCount` of its
 * hardest words above `level` go first, so they come back to practice.
 */
export function withHardWords(
  bank: readonly SavedWord[],
  bookText: string,
  { level, name }: { readonly level: number; readonly name: string },
): readonly SavedWord[] {
  const { met } = meetPage({ met: [], booksRead: 0, askedAt: 0, level, wins: 0 }, bookText);
  const saved = new Set(bank.map((entry) => entry.word));
  const hard = met
    .filter(({ word }) => !saved.has(word) && !isNameWord(word, name) && difficulty(word) > level)
    .sort((a, b) => difficulty(b.word) - difficulty(a.word))
    .slice(0, hardWordCount);
  return [...hard.map(({ word }) => ({ word, met: 0 })), ...bank];
}
