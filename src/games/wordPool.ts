import { difficulty, levelOf, wordsAtLevel, type VocabValues } from '@/reading/vocab';
import { knowItAfter, type SavedWord } from '@/reading/wordBank';
import { baseWord } from '@/reading/words';

import { meaningWords, sayWords, type Grade } from './content';
import { shuffle, type Random } from './shuffle';

/** Words a word game draws its round from: enough for every question and its wrong choices. */
export const poolSize = 8;

/** Every word the games ship with, for children who haven't read enough books yet. */
const builtInWords: readonly string[] = [
  ...new Set([...Object.values(sayWords).flat(), ...Object.values(meaningWords).flat()]),
];

/**
 * The words a game round quizzes, in this order: the child's word stars they
 * don't know yet, then words they met in their books at their level, then the
 * game's own words nearest their level. `keep` leaves out words a game can't
 * use, such as words without a meaning in Meaning Match.
 */
export function practicePool({
  vocab,
  bank,
  grade,
  keep = () => true,
  random = Math.random,
}: {
  readonly vocab: VocabValues;
  readonly bank: readonly SavedWord[];
  readonly grade: Grade;
  readonly keep?: (word: string) => boolean;
  readonly random?: Random;
}): readonly string[] {
  const level = levelOf(vocab, grade);
  const learning = bank
    .filter((saved) => saved.met < knowItAfter)
    .map((saved) => baseWord(saved.word) ?? saved.word);
  const fromBooks = wordsAtLevel(vocab, level);
  const nearest = [...builtInWords].sort(
    (a, b) => Math.abs(difficulty(a) - level) - Math.abs(difficulty(b) - level),
  );
  const pool = [...new Set([...learning, ...fromBooks, ...nearest])].filter(keep);
  // Word stars and book words come first; the order inside the round is mixed.
  return shuffle(pool.slice(0, poolSize), random);
}
