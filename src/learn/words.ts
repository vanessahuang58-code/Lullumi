import { storyNames } from '@/reading/meanings';
import { difficulty, isPracticeWord } from '@/reading/vocab';
import { baseWord, isNameWord, isSightWord, spokenWord, tokens } from '@/reading/words';

/** A word on a page to practice: where it is, how it is said, and the listed word it comes from. */
export interface PageWord {
  readonly page: number;
  /** Its place among the page's words. */
  readonly at: number;
  readonly say: string;
  readonly word: string;
  readonly base: string | undefined;
}

/** From this `difficulty`, a word is hard enough to join its page's hardest one. */
const hardFrom = 2;

/** The most hard words a page stops for. */
const hardPerPage = 2;

/** The most new words a book teaches, so its quiz stays short. */
const newPerBook = 6;

/** Every word of the book worth practicing, once, where it first comes. */
function bookWords(pages: readonly string[], name: string): readonly PageWord[] {
  const seen = new Set<string>();
  return pages.flatMap((text, page) =>
    tokens(text).flatMap(({ text: printed, word }, at): PageWord[] => {
      const base = baseWord(word);
      const known = base ?? word;
      if (word.length <= 3 || isSightWord(word) || isNameWord(word, name) || seen.has(known)) {
        return [];
      }
      // Someone in the story: a listed name, or a capital letter on a word with no meaning.
      if (base === undefined ? /^\P{L}*\p{Lu}/u.test(printed) : Object.hasOwn(storyNames, base)) {
        return [];
      }
      seen.add(known);
      return [{ page, at, say: spokenWord(printed), word, base }];
    }),
  );
}

const hardestFirst = (a: PageWord, b: PageWord) => difficulty(b.word) - difficulty(a.word);

/** Each page's hard words, in the order they are read; a word comes once in a book. */
export function hardWords(
  pages: readonly string[],
  name: string,
): readonly (readonly PageWord[])[] {
  const words = bookWords(pages, name);
  return pages.map((_, page) =>
    words
      .filter((word) => word.page === page)
      .sort(hardestFirst)
      .filter((word, rank) => rank === 0 || difficulty(word.word) >= hardFrom)
      .slice(0, hardPerPage)
      .sort((a, b) => a.at - b.at),
  );
}

/** The new words a book teaches, with a meaning each: its hardest, at most one on a page. */
export function newWords(pages: readonly string[], name: string): readonly PageWord[] {
  const taken = new Set<number>();
  return bookWords(pages, name)
    .filter(({ base }) => base !== undefined && isPracticeWord(base))
    .sort(hardestFirst)
    .filter(({ page }) => !taken.has(page) && taken.add(page))
    .slice(0, newPerBook)
    .sort((a, b) => a.page - b.page);
}
