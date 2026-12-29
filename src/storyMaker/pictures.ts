import type { Visitor } from '@/reader/books';

import type { Habitat } from './ingredients';
import type { MadeStory } from './endpoints';
import { madePictures, type PictureKey } from './madePictures';
import { sillyPictures } from './sillyPictures';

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

/**
 * Who stands in a made story's pictures: the family's own picture of the
 * friend, and our drawings of its trend characters. The family's picture
 * takes the place of the first drawing, since both show the friend.
 */
export function visitorsIn({
  trending,
  photo,
}: Pick<MadeStory, 'trending' | 'photo'>): readonly Visitor[] {
  // Saved stories are read back unchecked, and may name one from an older or newer app.
  const drawn = trending.flatMap((id) =>
    Object.hasOwn(sillyPictures, id) ? [sillyPictures[id]] : [],
  );
  return photo ? [photo, ...drawn.slice(1)] : drawn;
}
