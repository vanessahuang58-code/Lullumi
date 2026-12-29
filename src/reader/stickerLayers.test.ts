import { expect, it } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { skinTones } from '@/avatar/options';

import { scenes } from './starring';
import { savedStickerLook, stickerLayers } from './stickerLayers';

const scene = [...scenes.values()][0]!;
/** How many of a skin's layers come from the sheet of nearly black lines. */
const darkLines = (skin: number) =>
  stickerLayers(scene, savedStickerLook({ ...startingLook('girl'), skin })).filter(
    (layer) => layer.source === scene.dark && layer.count === 2,
  ).length;

it('draws a face that shows on the darkest skin, and keeps the brown lines on the lightest', () => {
  expect(darkLines(skinTones.length - 1)).toBe(2);
  expect(darkLines(0)).toBe(0);
});
