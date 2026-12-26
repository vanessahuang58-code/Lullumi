import { beforeEach, describe, expect, it } from '@jest/globals';

import { save } from '@/storage/device';

import { getFavoriteToy, removeFavoriteToy, saveFavoriteToy, type ToyValues } from './toy';

const toy = (name: string): ToyValues => ({
  picture: `data:image/webp;base64,${name}`,
  width: 200,
  height: 300,
  hold: [0.1, 0.4],
});

beforeEach(async () => {
  await removeFavoriteToy();
});

describe('the favorite toy', () => {
  it('starts with none', async () => {
    expect((await getFavoriteToy()).toy).toBeNull();
  });

  it('is one: a new toy takes the place of the old', async () => {
    await saveFavoriteToy(toy('bear'));
    await saveFavoriteToy(toy('bunny'));
    expect((await getFavoriteToy()).toy).toEqual(toy('bunny'));
  });

  it('can be taken away', async () => {
    await saveFavoriteToy(toy('bear'));
    await removeFavoriteToy();
    expect((await getFavoriteToy()).toy).toBeNull();
  });

  it('never shows a saved picture from somewhere else', async () => {
    save('favorite-toy', { ...toy('bear'), picture: 'https://example.com/bear.png' });
    expect((await getFavoriteToy()).toy).toBeNull();
  });
});
