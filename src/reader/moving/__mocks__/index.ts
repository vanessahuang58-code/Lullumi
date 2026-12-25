// Jest can't run the listing's `import()`: with `jest.mock` of this folder's index,
// each book's movements load with `require` instead.
import { jest } from '@jest/globals';

import type * as Moving from '..';
import type { MovingPages } from '../types';

const actual = jest.requireActual<typeof Moving>('..');

export const movingBooks: typeof Moving.movingBooks = new Map(
  [...actual.movingBooks.keys()].map((id) => [
    id,
    async () => jest.requireActual<{ readonly default: MovingPages }>(`../books/${id}`),
  ]),
);
