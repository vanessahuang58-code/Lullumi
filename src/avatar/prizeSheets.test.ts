import { existsSync, readdirSync } from 'node:fs';

import { expect, it } from '@jest/globals';

import { webpSize } from './webpSize.testing';

// A sheet with a top's frame missing stretches to fit, which moves every frame.
it('keeps each prize necklace, bow tie and backpack sheet the size of the free one', () => {
  const sheets = readdirSync('assets/avatar/prizes').flatMap((file) => {
    const [, kid, piece] =
      /^(girl|boy)-(starNecklace|goldChain|bowtie|backpack|backpackBehind)-/.exec(file) ?? [];
    const free = `assets/avatar/pieces/${kid}-${piece}.webp`;
    return existsSync(free) ? [{ file, free }] : [];
  });
  expect(sheets.length).toBeGreaterThan(0);
  for (const { file, free } of sheets) {
    expect({ file, ...webpSize(`assets/avatar/prizes/${file}`) }).toEqual({
      file,
      ...webpSize(free),
    });
  }
});
