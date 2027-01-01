import { useSuspense } from '@data-client/react';

import { getVocab } from '@/reading/vocab';
import { getWordBank } from '@/reading/wordBank';

import type { Grade } from './content';
import { practicePool } from './wordPool';

/**
 * Makes a fresh practice pool for each round of a word game, from the child's
 * word stars, the words they met in books and their word level as they are now.
 */
export function usePractice(
  grade: Grade,
  keep?: (word: string) => boolean,
): () => readonly string[] {
  const vocab = useSuspense(getVocab);
  const { words: bank } = useSuspense(getWordBank);
  return () => practicePool({ vocab, bank, grade, keep });
}
