import { describe, expect, it } from '@jest/globals';

import cheerJson from './cheer.json';
import { topCheering } from './cheer';
import { kidLayers, kids } from './options';

describe('cheering with one arm up', () => {
  it.each(kids)('is drawn for every outfit of the %s', (kid) => {
    const { outfits } = kidLayers[kid];
    expect(cheerJson[kid].tops).toHaveLength(outfits.length);
    for (const [i, outfit] of outfits.entries()) {
      const { body, arm } = topCheering(kid, i);
      // Outfits that keep their own colors have no pattern to draw.
      const patterned = !outfit.own;
      expect([outfit.name, body.pattern !== undefined]).toEqual([outfit.name, patterned]);
      expect([outfit.name, arm.pattern !== undefined]).toEqual([outfit.name, patterned]);
    }
  });
});
