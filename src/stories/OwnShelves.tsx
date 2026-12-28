import { useSuspense } from '@data-client/react';

import { allStories, type Mood } from './catalog';
import { getFavorites } from './favorites';
import { MadeShelf } from './MadeShelf';
import { ShelfRow } from './ShelfRow';

/** The child's own books, all or those of one mood: the ones they gave a heart, and the ones they made. */
export function OwnShelves({ mood }: { readonly mood?: Mood }) {
  const { books } = useSuspense(getFavorites);
  const loved = books.flatMap(
    (id) => allStories.find((story) => story.id === id && (!mood || story.mood === mood)) ?? [],
  );
  return (
    <>
      {loved.length > 0 && (
        <ShelfRow name="💜 My Favorites" books={loved.map((story) => ({ story }))} />
      )}
      <MadeShelf mood={mood} />
    </>
  );
}
