'use dom';

import type { DOMProps } from 'expo/dom';
import { useEffect, useEffectEvent } from 'react';

import type { Pixels } from './pixels';
import { type PhotoReading, readPixels } from './read';

interface Props {
  /** The photo as a data address. */
  readonly photo: string;
  readonly onRead: (reading: PhotoReading) => Promise<void>;
  /** The photo couldn't be opened or read. */
  readonly onFail: () => Promise<void>;
  readonly dom?: DOMProps;
}

/**
 * Reads the look of a photo and shows nothing. It's a page of its own inside the iPhone app,
 * because opening a photo's pixels needs a browser's canvas; the photo never leaves the device.
 */
export default function PhotoReader({ photo, onRead, onFail }: Props) {
  const read = useEffectEvent(onRead);
  const failed = useEffectEvent(onFail);
  useEffect(() => {
    let current = true;
    pixelsOf(photo)
      .then(readPixels)
      .then(
        (reading) => {
          if (current) void read(reading);
        },
        (error: unknown) => {
          console.warn('Could not read the photo', error);
          if (current) void failed();
        },
      );
    return () => {
      current = false;
    };
  }, [photo]);
  return null;
}

async function pixelsOf(photo: string): Promise<Pixels> {
  const image = new Image();
  image.src = photo;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (!pen) throw new Error('No canvas to read the photo with');
  pen.drawImage(image, 0, 0);
  return pen.getImageData(0, 0, canvas.width, canvas.height);
}
