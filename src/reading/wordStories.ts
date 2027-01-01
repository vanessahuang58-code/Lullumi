import { Endpoint } from '@data-client/endpoint';

import { paintedPages } from '@/reader/paintedPages';
import { heldBack } from '@/stories/heldBack';
import { library } from '@/stories/library';

import { storiesWithWords } from './wordBank';

/** A book's words download with it, so only this many painted books are looked through. */
const booksToSearch = 24;
/** The most books to offer. */
const booksToShow = 6;

/** Painted books with the child's saved words in them, those with the most first. */
export const getStoriesWithWords = new Endpoint(
  async ({ words }: { words: string }) => {
    const painted = library
      .filter(({ id }) => paintedPages.has(id) && !heldBack.has(id))
      .slice(0, booksToSearch);
    const loaded = await Promise.allSettled(painted.map((entry) => entry.load()));
    // A book that couldn't download is left out: the page works without it.
    const stories = loaded.flatMap((book) =>
      book.status === 'fulfilled' ? [book.value.default] : [],
    );
    return storiesWithWords(words.split(' '), stories)
      .slice(0, booksToShow)
      .map(({ story, words: found }) => ({ id: story.id, title: story.title, words: found }));
  },
  { name: 'getStoriesWithWords' },
);
