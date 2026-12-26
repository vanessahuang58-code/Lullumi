import { Asset } from 'expo-asset';

import type { Picture } from '@/reader/books';

/** A picture's full address in the browser. */
export function pictureAddress(picture: Picture): string {
  return new URL(
    typeof picture === 'string' ? picture : Asset.fromModule(picture).uri,
    document.baseURI,
  ).href;
}

/** A picture loaded for drawing on a canvas, in the browser. */
export async function loadImage(picture: Picture): Promise<HTMLImageElement> {
  const src = pictureAddress(picture);
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(`Couldn't load the picture ${src}`));
    image.src = src;
  });
}
