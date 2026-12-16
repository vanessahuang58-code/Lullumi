import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import type { StarterStory } from '@/stories/starter';

import { plainWord, tokens } from './words';

/** A word the child saved with the star on its word card, and how often they've met it since. */
export interface SavedWord {
  readonly word: string;
  /** Pages with this word the child has read since saving it. */
  readonly met: number;
}

/** Times a saved word is met before its star says "I know it!". */
export const knowItAfter = 5;

/** The child's word stars: tricky words saved to meet again in later stories. */
export class WordBank extends Entity {
  readonly id = 'word-bank';
  readonly words: readonly SavedWord[] = [];

  static override key = 'WordBank';

  /** Drops saved words this version of the app can't read. */
  static override process(input: Partial<WordBank>): Partial<WordBank> {
    const words = Array.isArray(input.words) ? input.words : [];
    return {
      id: 'word-bank',
      words: words.filter(
        (saved): saved is SavedWord =>
          typeof saved?.word === 'string' &&
          saved.word !== '' &&
          Number.isInteger(saved.met) &&
          saved.met >= 0,
      ),
    };
  }
}

const bankName = 'word-bank';

export const getWordBank = new Endpoint(
  async () => ({ id: 'word-bank', words: loadSaved<{ words: unknown }>(bankName)?.words }),
  { schema: WordBank, name: 'getWordBank' },
);

export const saveWordBank = new Endpoint(
  async (words: readonly SavedWord[]) => {
    save(bankName, { words });
    return { id: 'word-bank', words };
  },
  { schema: WordBank, name: 'saveWordBank', sideEffect: true },
);

/** The bank with a word saved (newest first), or taken out if it was saved. */
export function toggleWord(words: readonly SavedWord[], word: string): readonly SavedWord[] {
  return words.some((saved) => saved.word === word)
    ? words.filter((saved) => saved.word !== word)
    : [{ word, met: 0 }, ...words];
}

/**
 * The bank after the child reads a page: each saved word on it counts as met
 * once. Returns the same list when no saved word is on the page.
 */
export function meetWords(words: readonly SavedWord[], pageText: string): readonly SavedWord[] {
  const onPage = new Set(tokens(pageText).map((token) => token.word));
  if (!words.some((saved) => onPage.has(saved.word))) return words;
  return words.map((saved) => (onPage.has(saved.word) ? { ...saved, met: saved.met + 1 } : saved));
}

/**
 * Stories that use the child's saved words, most of them first, so saved words
 * come back to read again. Every age and reading level of a story counts.
 */
export function storiesWithWords<S extends StarterStory>(
  saved: readonly string[],
  stories: readonly S[],
): readonly { readonly story: S; readonly words: readonly string[] }[] {
  const wanted = new Set(saved.map(plainWord));
  return stories
    .map((story) => {
      const found = new Set<string>();
      for (const levels of Object.values(story.text)) {
        for (const pages of Object.values(levels)) {
          for (const page of pages) {
            for (const { word } of tokens(page)) if (wanted.has(word)) found.add(word);
          }
        }
      }
      return { story, words: [...found] };
    })
    .filter((match) => match.words.length > 0)
    .sort((a, b) => b.words.length - a.words.length);
}
