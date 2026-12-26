import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';
import type { StarterStory } from '@/stories/starter';

import { isNameWord, noteFor, plainWord, tokens } from './words';

/** A word the child saved with the star on its word card, and how often they've met it since. */
export interface SavedWord {
  readonly word: string;
  /** Pages with this word the child has read since saving it. */
  readonly met: number;
}

/** Times a saved word is met before its star says "I know it!". */
export const knowItAfter = 5;

/** The bank's id, which is also its name in the device's storage. */
const bankId = 'word-bank';

/** The child's word stars: tricky words saved to meet again in later stories. */
export class WordBank extends Entity {
  readonly id = bankId;
  readonly words: readonly SavedWord[] = [];

  static override key = 'WordBank';

  /** Drops saved words this version of the app can't read. */
  static override process(input: Partial<WordBank>): Partial<WordBank> {
    const words = Array.isArray(input.words) ? input.words : [];
    return {
      id: bankId,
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

export const getWordBank = new Endpoint(async () => ({ id: bankId, words: storedWords() }), {
  schema: WordBank,
  name: 'getWordBank',
});

/** Saves a word to the bank, or takes it out if it was saved. */
export const toggleSavedWord = new Endpoint(
  async (word: string) => saveBank(toggleWord(storedWords(), word)),
  { schema: WordBank, name: 'toggleSavedWord', sideEffect: true },
);

/** Counts a meeting for each saved word on a page the child read. */
export const meetSavedWords = new Endpoint(
  async (pageText: string) => {
    const words = storedWords();
    const met = meetWords(words, pageText);
    // Nothing saved is on this page: leave the device's copy alone.
    return met === words ? { id: bankId, words } : saveBank(met);
  },
  { schema: WordBank, name: 'meetSavedWords', sideEffect: true },
);

/** Saves the whole bank, as when practice words are added to it. */
export const saveWordBank = new Endpoint(async (words: readonly SavedWord[]) => saveBank(words), {
  schema: WordBank,
  name: 'saveWordBank',
  sideEffect: true,
});

/** The bank as last saved, rather than a page's copy of it, so two quick changes both stick. */
function storedWords(): readonly SavedWord[] {
  return WordBank.process({ words: loadSaved<{ words: SavedWord[] }>(bankId)?.words }).words ?? [];
}

function saveBank(words: readonly SavedWord[]) {
  save(bankId, { words });
  return { id: bankId, words };
}

/**
 * Whether a word can become a word star: not an easy sight word ("the",
 * "and"), and not part of the child's own name, possessive too ("Arya's").
 */
export function canSave(word: string, name: string): boolean {
  return noteFor(word).kind !== 'sight' && !isNameWord(word, name);
}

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
      const pages = Object.values(story.text).flatMap((levels) => Object.values(levels).flat());
      const found = new Set(
        pages
          .flatMap((page) => tokens(page).map((token) => token.word))
          .filter((word) => wanted.has(word)),
      );
      return { story, words: [...found] };
    })
    .filter((match) => match.words.length > 0)
    .sort((a, b) => b.words.length - a.words.length);
}
