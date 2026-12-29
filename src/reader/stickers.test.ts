import { describe, expect, it } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { accessories } from '@/avatar/options';

import { stickerParts } from './stickers';

describe('stickerParts', () => {
  it('draws everything worn on the head but glows', () => {
    const look = startingLook('girl', 3);
    const missing = accessories
      .filter(({ place }, i) => {
        const { over } = stickerParts({ ...look, accessories: [i] });
        return place === 'head' && over.length === 0;
      })
      .map(({ name }) => name);
    expect(missing).toEqual([
      'Fire hair',
      'Electric hair',
      'Energy crown',
      'Violet energy crown',
      'Blue fire hair',
      'Rainbow fire hair',
    ]);
  });
});
