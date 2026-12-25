import type { Habitat } from './ingredients';
import type { MadeStory } from './endpoints';
import { madePictures, type PictureKey } from './madePictures';

/**
 * The picture for a story's kind of place and time of day. Every Habitat has
 * one; the anywhere fallback guards saved stories, which are read back
 * unchecked and could hold a place from an older or newer app.
 */
export function pictureFor(place: Habitat | undefined, time: 'day' | 'night'): number {
  const key: PictureKey = `${place ?? 'anywhere'}-${time}`;
  return madePictures[key] ?? madePictures[`anywhere-${time}`];
}

/** A made story's picture: its kind of place, at night for a bedtime story. */
export function pictureOf({ place, story }: Pick<MadeStory, 'place' | 'story'>): number {
  return pictureFor(place, story.mood === 'bedtime' ? 'night' : 'day');
}
