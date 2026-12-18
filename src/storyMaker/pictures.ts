import type { Habitat } from './ingredients';
import { madePictures, type PictureKey } from './madePictures';

/**
 * The picture for a story's kind of place and time of day. A saved story is
 * read back unchecked, so a place with no picture shows the anywhere one.
 */
export function pictureFor(place: Habitat | undefined, time: 'day' | 'night'): number {
  const key: PictureKey = `${place ?? 'anywhere'}-${time}`;
  return madePictures[key] ?? madePictures[`anywhere-${time}`];
}
