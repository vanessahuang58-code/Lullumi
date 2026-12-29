import { describe, expect, it, jest } from '@jest/globals';
import * as silk from '@reactive/silk-native';
import { render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { loadBook } from './books';
import { MovingPicture } from './MovingPicture';

jest.mock('@/stories/library');
jest.mock('@/stories/poems');
jest.mock('./moving');
jest.mock('@reactive/silk-native', () => ({
  ...jest.requireActual<object>('@reactive/silk-native'),
  useReducedMotion: jest.fn(() => false),
}));

/** How many pictures are drawn for the first page of a book whose cover has candles. */
async function imagesOnCover() {
  const book = (await loadBook('birthday-cake-that-ran-away'))!;
  render(
    <ThemeRoot>
      <MovingPicture
        picture={book.pictures[0]!}
        details={book.moving?.get(1)}
        label="Page 1"
        night={false}
      />
    </ThemeRoot>,
  );
  return screen.getByLabelText('Page 1').querySelectorAll('img').length;
}

describe('MovingPicture', () => {
  it('moves the fire in a painting that has some', async () => {
    expect(await imagesOnCover()).toBeGreaterThan(1);
  });

  it('shows only the still painting when the device asks for reduced motion', async () => {
    jest.mocked(silk.useReducedMotion).mockReturnValue(true);
    expect(await imagesOnCover()).toBe(1);
  });
});
