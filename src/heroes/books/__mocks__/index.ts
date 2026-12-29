// Jest can't run the `import()` calls in this folder's index.ts. With `jest.mock`,
// each book's drawings load with `require` instead.
import { jest } from '@jest/globals';

import type * as Books from '..';
import type { HeroDrawings } from '../../heroArt';

const actual = jest.requireActual<typeof Books>('..');

export const heroBooks: typeof Books.heroBooks = new Map(
  [...actual.heroBooks.keys()].map((id) => [
    id,
    async () => ({ default: jest.requireActual<HeroDrawings>(`../${id}.json`) }),
  ]),
);
