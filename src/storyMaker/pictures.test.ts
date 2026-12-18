import { describe, expect, it } from '@jest/globals';

import { madePictures, pictureFor } from './pictures';

describe('made-story pictures', () => {
  it("show the story's kind of place, by day or night", () => {
    expect(pictureFor('ocean', 'day')).toBe(madePictures['ocean-day']);
    expect(pictureFor('snow', 'night')).toBe(madePictures['snow-night']);
  });

  it('show anywhere for no place, or a place with no picture', () => {
    expect(pictureFor(undefined, 'day')).toBe(madePictures['anywhere-day']);
    expect(pictureFor('volcano', 'night')).toBe(madePictures['anywhere-night']);
  });
});
