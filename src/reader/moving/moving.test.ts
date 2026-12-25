import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it, jest } from '@jest/globals';

import paintings from '../../../scripts/moving/paintings.json';
import { paintedPages } from '../paintedPages';

import { movingBooks } from '.';
import { pageSize, type Box } from './types';

jest.mock('.');

function expectInside([left, top, width, height]: Box, [wide, high]: readonly [number, number]) {
  expect(Math.min(left, top)).toBeGreaterThanOrEqual(0);
  expect(left + width).toBeLessThanOrEqual(wide);
  expect(top + height).toBeLessThanOrEqual(high);
}

describe.each([...movingBooks])('what moves in %s', (id, load) => {
  it('sits on a painted page, and is cut from inside its sheet', async () => {
    const { default: pages } = await load();
    for (const [page, { cutOuts, shine = [] }] of pages) {
      expect(paintedPages.get(id)?.[page - 1]).toBeDefined();
      for (const [left, top, width, height] of shine) {
        expectInside([left, top, width, height], [pageSize, pageSize]);
      }
      if (!cutOuts) continue;
      const { sheet, water = [], glow = [], fire = [], vapor = [] } = cutOuts;
      for (const { box } of [...water, ...fire, ...vapor]) expectInside(box, [pageSize, pageSize]);
      const crops = [
        ...[...water, ...glow, ...vapor].map(({ crop }) => crop),
        ...fire.flatMap(({ flame, ground, light }) => [flame, ground, light.crop]),
      ];
      for (const crop of crops) expectInside(crop, sheet.size);
    }
  });

  // Marks fit one painting only. When this fails, a page was repainted: look at it, move its
  // marks in scripts/moving/marks/ to match, and run scripts/moving/cut.py.
  it('was marked on the paintings the book shows now', () => {
    const marked = (paintings as Record<string, Record<string, string>>)[id]!;
    for (const [page, hash] of Object.entries(marked)) {
      const file = join('assets/books', id, `page-${page.padStart(2, '0')}.webp`);
      const now = createHash('sha256').update(readFileSync(file)).digest('hex');
      expect({ page, hash: now }).toEqual({ page, hash });
    }
  });
});
