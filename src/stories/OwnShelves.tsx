import { useSuspense } from '@data-client/react';
import { Text } from '@reactive/silk-native';

import { allStories, type Mood } from './catalog';
import { getFavorites } from './favorites';
import { MadeShelf, useMadeStories } from './MadeShelf';
import { ShelfRow } from './ShelfRow';

/** The child's own books, all or those of one mood: the ones they gave a heart, and the ones they made. */
export function OwnShelves({ mood }: { readonly mood?: Mood }) {
  const { books } = useSuspense(getFavorites);
  const loved = books.flatMap(
    (id) => allStories.find((story) => story.id === id && (!mood || story.mood === mood)) ?? [],
  );
  const made = useMadeStories(mood);
  if (loved.length + made.length === 0) {
    return (
      <Text role="body" tone="secondary">
        Books you give a heart ❤️ and stories you make will show up here first.
      </Text>
    );
  }
  return (
    <>
      {loved.length > 0 && (
        <ShelfRow name="❤️ My Favorites" books={loved.map((story) => ({ story }))} />
      )}
      <MadeShelf made={made} />
    </>
  );
}
