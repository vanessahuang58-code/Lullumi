// Jest can't run the `import()` calls in this folder's index.ts. With `jest.mock`, each
// book's movements load with `require` instead, and a test can make the next loads fail.
import { jest } from '@jest/globals';

import type * as Moving from '..';
import type { MovingPages } from '../types';

export const mockMoving = { fails: 0 };

const actual = jest.requireActual<typeof Moving>('..');

export const movingBooks: typeof Moving.movingBooks = new Map(
  [...actual.movingBooks.keys()].map((id) => [
    id,
    async () => {
      if (mockMoving.fails > 0) {
        mockMoving.fails--;
        throw new Error('Loading module failed');
      }
      return jest.requireActual<{ readonly default: MovingPages }>(`../books/${id}`);
    },
  ]),
);
