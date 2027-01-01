import { existsSync, readFileSync, readdirSync } from 'node:fs';

import { expect, it } from '@jest/globals';

/** The size in a WebP file's extended header. */
function sizeOf(file: string) {
  const bytes = readFileSync(file);
  return [bytes.readUIntLE(24, 3) + 1, bytes.readUIntLE(27, 3) + 1];
}

// A sheet with a top's frame missing stretches to fit, which moves every frame.
it('has each necklace, bow tie and backpack in every prize color for as many tops as the free one', () => {
  const sheets = readdirSync('assets/avatar/prizes').flatMap((file) => {
    const [, kid, piece] =
      /^(girl|boy)-(starNecklace|goldChain|bowtie|backpack|backpackBehind)-/.exec(file) ?? [];
    const free = `assets/avatar/pieces/${kid}-${piece}.webp`;
    return existsSync(free) ? [{ file, free }] : [];
  });
  expect(sheets.length).toBeGreaterThan(0);
  for (const { file, free } of sheets) {
    expect([file, ...sizeOf(`assets/avatar/prizes/${file}`)]).toEqual([file, ...sizeOf(free)]);
  }
});
