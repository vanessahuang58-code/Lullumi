// Jest can't run `import()`. With `jest.mock('@/stories/choiceArt')`, each
// book's answer drawings load with `require` instead.
import { jest } from '@jest/globals';

import type * as ChoiceArt from '../index';

const actual = jest.requireActual<typeof ChoiceArt>('../index');

export const choiceArt: typeof actual.choiceArt = Object.fromEntries(
  Object.keys(actual.choiceArt).map((id) => [
    id,
    () =>
      Promise.resolve(jest.requireActual<{ default: readonly (readonly number[])[] }>(`../${id}`)),
  ]),
);
