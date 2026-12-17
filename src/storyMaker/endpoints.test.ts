import { describe, expect, it, jest } from '@jest/globals';

import { loadSaved } from '@/storage/device';

import { makeStory, storyMaker } from './endpoints';
import type { MadeStory, Notebook } from './types';

const input = { idea: '', mood: 'daytime', grade: 'K' } as const;

/** A tiny made story, with `title` as its only text. */
function madeWith(title: string, n: number): MadeStory {
  return {
    story: { title } as MadeStory['story'],
    kind: 'silly',
    heard: [],
    entry: { keys: [`key-${n}`], combo: `combo-${n}` },
  };
}

describe('makeStory', () => {
  it('never shows a story with a blocked word: it asks again, then gives up', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockResolvedValueOnce(madeWith('The gun', 1));
    make.mockResolvedValueOnce(madeWith('The kite', 2));
    const kept = await makeStory(input);
    expect(kept).toMatchObject({ story: { title: 'The kite', id: kept.id } });
    expect(loadSaved<Notebook>('story-notebook')?.combos).toEqual(['combo-2']);

    make.mockResolvedValue(madeWith('The gun', 3));
    await expect(makeStory(input)).rejects.toThrow();
    make.mockRestore();
  });
});
