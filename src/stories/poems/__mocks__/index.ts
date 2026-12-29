// Jest can't run the poems' `import()`. With `jest.mock('@/stories/poems')`, each one is read from
// its file directly instead.
import { jest } from '@jest/globals';

import type * as Poems from '..';
import type { PageTexts } from '../../starter/types';

const actual = jest.requireActual<typeof Poems>('..');

export const poems: typeof actual.poems = Object.fromEntries(
  Object.keys(actual.poems).map((id) => [
    id,
    async () => jest.requireActual<{ default: PageTexts }>(`../${id}`),
  ]),
);

export const { inPoem } = actual;
