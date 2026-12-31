import { useSuspense } from '@data-client/react';

import { allStories, type Story } from './catalog';
import { EmptyShelf } from './EmptyShelf';
import { getFavorites } from './favorites';
import { MadeShelf } from './MadeShelf';
import { ShelfRow } from './ShelfRow';

/** When a book wakes up, such as "6 am"; nothing for one that can be read now. */
export type WakesAt = (story: Pick<Story, 'id' | 'mood'>) => string | undefined;

/**
 * The child's own two shelves: the books they gave a heart, and the stories they
 * made. Always there with every book on them, so none seems lost: a book for the
 * other time of day sleeps in its place.
 */
export function OwnShelves({ wakesAt }: { readonly wakesAt: WakesAt }) {
  const { books } = useSuspense(getFavorites);
  const loved = books.flatMap((id) => allStories.find((story) => story.id === id) ?? []);
  return (
    <>
      <ShelfRow
        name="❤️ Books I Love"
        books={loved.map((story) => ({ story, wakesAt: wakesAt(story) }))}
        empty={<EmptyShelf icon="🤍" text="Tap the heart on a book to keep it here." />}
      />
      <MadeShelf wakesAt={wakesAt} />
    </>
  );
}
