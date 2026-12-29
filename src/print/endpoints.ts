import { Endpoint } from '@data-client/endpoint';

import type { HeroLayer } from '@/heroes/heroArt';
import type { Picture } from '@/reader/books';
import { scenes } from '@/reader/starring';
import type { StickerLook } from '@/reader/stickerLayers';

import { coloringPage, pictureOfLayers, pictureWithChild } from './printBook';

/** How a picture prints. */
export interface PictureToPrint {
  readonly picture: Picture;
  /** The child to draw into it, where a book leaves room for them. */
  readonly look: StickerLook;
  /** The pieces that draw it with the visitor's own child in it, in a book that has them. */
  readonly layers?: readonly HeroLayer[] | undefined;
  /** As outlines on white, to color in. */
  readonly coloring: boolean;
}

/** A picture ready for paper; drawing or tracing it once is enough. */
export const getPrintedPicture = new Endpoint(
  async ({ picture, look, layers, coloring }: PictureToPrint): Promise<Picture> => {
    const scene = scenes.get(picture);
    const full = layers
      ? await pictureOfLayers(layers)
      : scene
        ? await pictureWithChild(scene, look)
        : picture;
    return coloring ? coloringPage(full) : full;
  },
  { name: 'getPrintedPicture', dataExpiryLength: Infinity },
);
