// Jest can't run the library's `import()`. With `jest.mock('@/stories/library')`,
// each story loads from the full list instead, and a test can make the next
// loads fail, as when the connection drops.
import { jest } from '@jest/globals';

import type * as Library from '../library';
import { starterStories } from '../starter';

export const mockLoad = { fails: 0 };

const actual = jest.requireActual<typeof Library>('../library');
const stories = new Map(starterStories.map((story) => [story.id, story]));

export const library: readonly Library.LibraryEntry[] = actual.library.map((entry) => ({
  ...entry,
  load: async () => {
    if (mockLoad.fails > 0) {
      mockLoad.fails--;
      throw new Error('Loading module failed');
    }
    const story = stories.get(entry.id);
    if (!story) throw new Error(`No starter story ${entry.id}`);
    return { default: story };
  },
}));
