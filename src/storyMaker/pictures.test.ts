import { describe, expect, it } from '@jest/globals';

import type { Habitat } from './ingredients';
import { madePictures } from './madePictures';
import { pictureFor, pictureOf, visitorsIn } from './pictures';
import { sillyPictures } from './sillyPictures';

describe('made-story pictures', () => {
  it("show the story's kind of place, by day or night", () => {
    expect(pictureFor('ocean', 'day')).toBe(madePictures['ocean-day']);
    expect(pictureFor('snow', 'night')).toBe(madePictures['snow-night']);
  });

  it('show anywhere for no place, or a place with no picture', () => {
    expect(pictureFor(undefined, 'day')).toBe(madePictures['anywhere-day']);
    // A saved story is read back unchecked, so it can hold a place we don't know.
    expect(pictureFor('volcano' as Habitat, 'night')).toBe(madePictures['anywhere-night']);
  });

  it('are at night for a bedtime story', () => {
    const story = (mood: string) => ({ place: 'ocean', story: { mood } }) as never;
    expect(pictureOf(story('bedtime'))).toBe(madePictures['ocean-night']);
    expect(pictureOf(story('daytime'))).toBe(madePictures['ocean-day']);
  });

  it('show the trend characters in a story, leaving out any we have no drawing of', () => {
    expect(visitorsIn({ trending: ['drum', 'shark'] })).toEqual([
      sillyPictures.drum,
      sillyPictures.shark,
    ]);
    // The family's own picture of the friend takes the first one's place.
    expect(visitorsIn({ trending: ['drum', 'shark'], photo: 'data:x' })).toEqual([
      'data:x',
      sillyPictures.shark,
    ]);
    expect(visitorsIn({ trending: ['toString' as 'drum'] })).toEqual([]);
  });
});
