import { Endpoint, Entity } from '@data-client/endpoint';

import { loadSaved, save } from '@/storage/device';

/** The books this child gave a heart, newest first, saved on the device. */
export class Favorites extends Entity {
  readonly id = 'favorites';
  readonly books: readonly string[] = [];

  static override key = 'Favorites';

  static override process(input: Partial<Favorites>): Partial<Favorites> {
    const { books } = input;
    return {
      id: 'favorites',
      books: Array.isArray(books) ? books.filter((id) => typeof id === 'string') : [],
    };
  }
}

const savedName = 'favorites';

function savedFavorites(): readonly string[] {
  return Favorites.process({ ...loadSaved<Partial<Favorites>>(savedName) }).books!;
}

export const getFavorites = new Endpoint(
  async () => ({ id: 'favorites', books: savedFavorites() }),
  { schema: Favorites, name: 'getFavorites' },
);

/** Gives a book a heart, or takes it back. */
export const setFavorite = new Endpoint(
  async ({ story, loved }: { story: string; loved: boolean }) => {
    const others = savedFavorites().filter((id) => id !== story);
    const books = loved ? [story, ...others] : others;
    save(savedName, { books });
    return { id: 'favorites', books };
  },
  { schema: Favorites, name: 'setFavorite', sideEffect: true },
);
