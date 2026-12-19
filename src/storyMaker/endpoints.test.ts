import { describe, expect, it, jest } from '@jest/globals';

import { loadSaved } from '@/storage/device';

import { getMadeStory, keptStories, makeStory, storyMaker } from './endpoints';
import type { MadeStory, Notebook } from './types';

const input = { idea: '', mood: 'daytime', grade: 'K' } as const;

/** A tiny made story, with `title` as its only text. */
function madeWith(title: string, n: number): MadeStory {
  return {
    story: { title } as MadeStory['story'],
    kind: 'silly',
    heard: [],
    entry: { keys: [`key-${n}`], combo: `combo-${n}` },
    place: 'forest',
  };
}

describe('makeStory', () => {
  it('never shows a story with a blocked word: it asks again, then gives up', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockResolvedValueOnce(madeWith('The gun', 1));
    make.mockResolvedValueOnce(madeWith('The kite', 2));
    const kept = await makeStory(input);
    expect(kept.story).toMatchObject({ title: 'The kite', id: kept.id });
    await expect(getMadeStory({ id: kept.id })).resolves.toMatchObject({
      story: kept.story,
      place: 'forest',
    });
    expect(loadSaved<Notebook>('story-notebook')?.combos).toEqual(['combo-2']);

    make.mockResolvedValue(madeWith('The gun', 3));
    await expect(makeStory(input)).rejects.toThrow();
    make.mockRestore();
  });

  it('never makes a story from a worrying idea, even if a screen lets one through', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockResolvedValue(madeWith('The kite', 1));
    await makeStory({ ...input, idea: 'my dad hits me' });
    expect(make.mock.calls[0]![0]).toMatchObject({ idea: '' });
    make.mockRestore();
  });

  it('keeps the newest stories and lets go of the oldest, so storage never fills', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockImplementation(async () => madeWith('The kite', 1));
    const ids: string[] = [];
    for (let i = 0; i < keptStories + 2; i++) ids.push((await makeStory(input)).id);
    await expect(getMadeStory({ id: ids[0]! })).rejects.toMatchObject({ status: 404 });
    await expect(getMadeStory({ id: ids[1]! })).rejects.toMatchObject({ status: 404 });
    await expect(getMadeStory({ id: ids[2]! })).resolves.toMatchObject({ id: ids[2] });
    await expect(getMadeStory({ id: ids.at(-1)! })).resolves.toMatchObject({ id: ids.at(-1) });
    make.mockRestore();
  });
});
