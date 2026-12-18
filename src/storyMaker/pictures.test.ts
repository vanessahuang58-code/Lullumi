import { describe, expect, it } from '@jest/globals';

import type { Habitat } from './ingredients';
import { madePictures } from './madePictures';
import { pictureFor } from './pictures';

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
});
