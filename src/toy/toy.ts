import { Endpoint, Entity } from '@data-client/endpoint';

import { forget, loadSaved, save } from '@/storage/device';

/** A toy as painted: only this is kept, never the photo it came from. */
export interface ToyValues {
  /** The painted toy as a data address. */
  readonly picture: string;
  readonly width: number;
  readonly height: number;
  /** Where a hand holds it, as parts of its width and height. */
  readonly hold: readonly [number, number];
}

/**
 * The child's favorite toy, which their character carries. It stays on this
 * device and shows only on the child's own character: a toy is often somebody
 * else's famous character, so it is never printed, sold or shown to others.
 * There is one, so a new one takes its place.
 */
export class FavoriteToy extends Entity {
  readonly id = 'toy';
  readonly toy: ToyValues | null = null;

  static override key = 'FavoriteToy';
}

const toyName = 'favorite-toy';

export const getFavoriteToy = new Endpoint(
  async () => ({ id: 'toy', toy: readable(loadSaved<ToyValues>(toyName)) }),
  { schema: FavoriteToy, name: 'getFavoriteToy' },
);

export const saveFavoriteToy = new Endpoint(
  async (toy: ToyValues) => {
    save(toyName, toy);
    return { id: 'toy', toy };
  },
  { schema: FavoriteToy, name: 'saveFavoriteToy', sideEffect: true },
);

export const removeFavoriteToy = new Endpoint(
  async () => {
    forget(toyName);
    return { id: 'toy', toy: null };
  },
  { schema: FavoriteToy, name: 'removeFavoriteToy', sideEffect: true },
);

/** The saved toy, or none when what is saved isn't one. */
function readable(saved: ToyValues | undefined): ToyValues | null {
  const whole =
    typeof saved?.picture === 'string' &&
    saved.picture.startsWith('data:image/') &&
    saved.width > 0 &&
    saved.height > 0 &&
    Array.isArray(saved.hold) &&
    saved.hold.length === 2 &&
    saved.hold.every(Number.isFinite);
  return whole ? saved : null;
}
