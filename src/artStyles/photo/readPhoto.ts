import { loadImage } from '@/ui/loadImage';

import type { Pixels } from './pixels';
import { type PhotoReading, readPixels } from './read';

/** Reads the look of a photo, given as a data address, in the browser. Rejects if it can't be opened. */
export async function readPhoto(photo: string): Promise<PhotoReading> {
  return readPixels(await pixelsOf(photo));
}

async function pixelsOf(photo: string): Promise<Pixels> {
  const image = await loadImage(photo);
  const canvas = document.createElement('canvas');
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (!pen) throw new Error('No canvas to read the photo with');
  pen.drawImage(image, 0, 0);
  return pen.getImageData(0, 0, canvas.width, canvas.height);
}
