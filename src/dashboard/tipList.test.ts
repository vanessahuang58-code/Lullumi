import { describe, expect, it } from '@jest/globals';

import { meterOverCorners, sceneFor } from './arch';
import {
  arrow,
  boxIn,
  isMeasured,
  layTip,
  onScreen,
  tips,
  type Box,
  type MeasuredTarget,
} from './tipList';

const screens = [
  { width: 320, height: 568 },
  { width: 375, height: 548 },
  { width: 390, height: 844 },
  { width: 600, height: 560 },
  { width: 768, height: 560 },
  { width: 900, height: 620 },
  { width: 1024, height: 560 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

/** Where the page puts the two things a tip measures. */
function corner(at: MeasuredTarget, { width, height }: (typeof screens)[number]): Box {
  const x = at === 'parents' ? 18 : meterOverCorners(width) ? width / 2 - 40 : width / 2 + 120;
  return { x, y: height - 66, width: 110, height: 48 };
}

/** The most lines of words a tip can need, with its dots and the close button over it. */
const tallest = (width: number) => (width > 320 ? 124 : 150) + 20;

const cases = screens.flatMap((screen) =>
  (['night', 'day'] as const).map((time) => ({ ...screen, time })),
);

describe('layTip', () => {
  it.each(cases)('keeps every $time tip on a $width by $height screen', ({ time, ...screen }) => {
    const scene = sceneFor(screen.width, screen.height);
    for (const { at } of tips) {
      // Stands in the middle; the layout check sees that it fits.
      if (at === 'companions') continue;
      const box = isMeasured(at) ? corner(at, screen) : onScreen(boxIn(scene, at, time), screen);
      expect(box.x).toBeGreaterThanOrEqual(3);
      expect(box.x + box.width).toBeLessThanOrEqual(screen.width - 3);
      const { words, arrow: drawn } = layTip(box, screen);
      expect(words.left).toBeGreaterThanOrEqual(16);
      expect(words.left + words.width).toBeLessThanOrEqual(screen.width - 16);
      expect(drawn.left).toBeGreaterThanOrEqual(0);
      expect(drawn.left + arrow.width).toBeLessThanOrEqual(screen.width);
      const room = words.bottom ?? words.top;
      expect(room + tallest(words.width)).toBeLessThanOrEqual(screen.height);
    }
  });
});
