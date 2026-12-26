import { beforeEach, describe, expect, it, jest } from '@jest/globals';

import { startingLook } from '@/avatar/look';
import { scenes, type Scene } from '@/reader/starring';
import { savedStickerLook } from '@/reader/stickerLayers';

import { getPrintedPicture } from './endpoints';
import * as printer from './printBook';

jest.mock('./printBook', () => ({
  coloringPage: jest.fn(async (picture: unknown) => `outlines of ${String(picture)}`),
  pictureWithChild: jest.fn(async () => 'page with the child'),
}));

const look = savedStickerLook(startingLook('girl'));
const [[empty, scene]] = [...scenes] as [[number, Scene]];

describe('getPrintedPicture', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('draws the child into the empty pages of a book that stars them, in color and in outlines', async () => {
    expect(await getPrintedPicture({ picture: empty, look, coloring: false })).toBe(
      'page with the child',
    );
    expect(printer.pictureWithChild).toHaveBeenCalledWith(scene, look);
    expect(await getPrintedPicture({ picture: empty, look, coloring: true })).toBe(
      'outlines of page with the child',
    );
  });

  it('prints any other painting as it is', async () => {
    const picture = 'https://example.com/painted.webp';
    expect(await getPrintedPicture({ picture, look, coloring: false })).toBe(picture);
    expect(printer.pictureWithChild).not.toHaveBeenCalled();
  });
});
