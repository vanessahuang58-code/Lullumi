import { describe, expect, it, jest } from '@jest/globals';
import * as silk from '@reactive/silk-native';
import { render, screen } from '@testing-library/react';

import { ThemeRoot } from '@/theme/ThemeRoot';

import { movingDetails } from './moving/details';
import { pageSize } from './moving/types';
import { MovingPicture } from './MovingPicture';

jest.mock('@reactive/silk-native', () => ({
  ...jest.requireActual<object>('@reactive/silk-native'),
  useReducedMotion: jest.fn(() => false),
}));

const [painting, details] = [...movingDetails].find(([, { fire }]) => fire)!;

function imagesIn() {
  render(
    <ThemeRoot>
      <MovingPicture picture={painting} label="Page 1" night={false} />
    </ThemeRoot>,
  );
  return screen.getByLabelText('Page 1').querySelectorAll('img').length;
}

describe('MovingPicture', () => {
  it('moves the fire in a painting that has some', () => {
    expect(details.sheet).toBeDefined();
    expect(imagesIn()).toBeGreaterThan(1);
  });

  it('shows only the still painting when the device asks for reduced motion', () => {
    jest.mocked(silk.useReducedMotion).mockReturnValue(true);
    expect(imagesIn()).toBe(1);
  });

  it('keeps every cut-out on its page and its sheet', () => {
    for (const { sheetSize, fire = [], water = [] } of movingDetails.values()) {
      const cuts = [...fire.flatMap((f) => [f.flame, f.ground]), ...water.map((w) => w.cut)];
      for (const [left, top, width, height, sheetLeft, sheetTop] of cuts) {
        expect(left + width).toBeLessThanOrEqual(pageSize);
        expect(top + height).toBeLessThanOrEqual(pageSize);
        expect(sheetLeft + width).toBeLessThanOrEqual(sheetSize![0]);
        expect(sheetTop + height).toBeLessThanOrEqual(sheetSize![1]);
      }
    }
  });
});
