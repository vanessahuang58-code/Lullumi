import { describe, expect, it } from '@jest/globals';

import { kidPlace } from './art';
import { camera, partsInRoom, standing } from './camera';
import { heights, kids } from './options';

const room = { w: 360, h: 280 };

describe('standing', () => {
  it('keeps the feet in one spot at every height', () => {
    for (const kid of kids) {
      const { x, y, scale, feet, middle } = kidPlace[kid];
      for (const height of heights.keys()) {
        const place = standing(kid, height);
        expect(place.y + feet * place.scale).toBeCloseTo(y + feet * scale);
        expect(place.x + middle * place.scale).toBeCloseTo(x + middle * scale);
      }
    }
  });
});

describe('partsInRoom', () => {
  it('keeps every tappable part inside the frame, and drops those out of sight', () => {
    for (const kid of kids)
      for (const focus of ['body', 'face', 'shoes'] as const) {
        const parts = partsInRoom(kid, 1, camera(kid, 1, focus, room), room);
        for (const { left, top, width, height } of parts) {
          expect(Math.min(left, top)).toBeGreaterThanOrEqual(0);
          expect(left + width).toBeLessThanOrEqual(room.w + 0.01);
          expect(top + height).toBeLessThanOrEqual(room.h + 0.01);
        }
        const names = parts.map((p) => p.part);
        expect(names.includes('eyes')).toBe(focus !== 'shoes');
        expect(names.includes('shoes')).toBe(focus !== 'face');
      }
  });
});
