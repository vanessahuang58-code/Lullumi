import { plainWord } from '@/reading/words';

import { meanings } from '@/reading/meanings';

import {
  letterSounds,
  meaningWords,
  sayWords,
  sentences,
  type Grade,
  type LetterSound,
} from './content';

/** Questions in one round of a game: short, so a round never drags. */
export const roundLength = 5;

/** A number from 0 (inclusive) to 1 (exclusive), like `Math.random`; tests pass their own. */
export type Random = () => number;

/** A new list with the same items in a random order. */
export function shuffle<T>(items: readonly T[], random: Random = Math.random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** A question with one right answer among a few choices. */
export interface PickQuestion<T> {
  readonly answer: T;
  readonly choices: readonly T[];
}

/** A round of pick-one questions: each answer from `pool` once, with other items as the wrong choices. */
function pickRound<T>(
  pool: readonly T[],
  choiceCount: number,
  random: Random,
): readonly PickQuestion<T>[] {
  return shuffle(pool, random)
    .slice(0, roundLength)
    .map((answer) => ({
      answer,
      choices: shuffle(
        [
          answer,
          ...shuffle(
            pool.filter((item) => item !== answer),
            random,
          ).slice(0, choiceCount - 1),
        ],
        random,
      ),
    }));
}

/** A "Sound pop" question: hear `answer`, pop its bubble among `choices`. */
export type SoundQuestion = PickQuestion<LetterSound>;

/** Bubbles to pick from in "Sound pop". */
export const soundChoices = 3;

/**
 * A round of "Sound pop". Kindergarten hears the first single letters; older
 * children also get the sound groups (sh, ch, th).
 */
export function soundRound(grade: Grade, random: Random = Math.random): readonly SoundQuestion[] {
  const pool =
    grade === 0 ? letterSounds.filter((sound) => sound.letters.length === 1) : letterSounds;
  return pickRound(pool, soundChoices, random);
}

/** A round of "Say it!": words at the child's grade. */
export function sayRound(grade: Grade, random: Random = Math.random): readonly string[] {
  return shuffle(sayWords[grade], random).slice(0, roundLength);
}

/**
 * Whether the listener heard the child say exactly this word. Games ask for a
 * clear word, unlike the stories, where any real try counts.
 */
export function saidWord(word: string, transcript: string): boolean {
  const target = plainWord(word);
  return transcript.split(/[\s-]+/).some((heard) => plainWord(heard) === target);
}

/** Sentences for a round of "Sentence builder": short ones until 3rd grade. */
export function sentenceRound(grade: Grade, random: Random = Math.random): readonly string[] {
  return shuffle(sentences[grade <= 2 ? 'easy' : 'harder'], random).slice(0, roundLength);
}

/** A sentence's words as tiles, without the full stop, in the order they are read. */
export function sentenceWords(sentence: string): readonly string[] {
  return sentence
    .split(/\s+/)
    .map((word) => word.replace(/[.!?,]+$/, ''))
    .filter(Boolean);
}

/** Meanings to pick from in "Meaning match". */
export const meaningChoices = 3;

/** A word and a short meaning a child can follow. */
export interface WordMeaning {
  readonly word: string;
  readonly meaning: string;
}

/** A "Meaning match" question: pick the meaning of `answer.word` among `choices`. */
export type MeaningQuestion = PickQuestion<WordMeaning>;

/** The "Meaning match" words for a grade: 3rd grade's for younger children. */
function meaningLevel(grade: Grade): 3 | 4 | 5 {
  return grade <= 3 ? 3 : grade === 4 ? 4 : 5;
}

/** A round of "Meaning match": words at the child's grade, with their story meanings. */
export function meaningRound(
  grade: Grade,
  random: Random = Math.random,
): readonly MeaningQuestion[] {
  const pool = meaningWords[meaningLevel(grade)].map((word) => ({
    word,
    meaning: meanings[word]!,
  }));
  return pickRound(pool, meaningChoices, random);
}

/**
 * Stars for a finished round: one for each question answered right on the
 * first or second try. Every round that ends gives at least one star.
 */
export function starsFor(rightOnTime: number): number {
  return Math.max(1, rightOnTime);
}
