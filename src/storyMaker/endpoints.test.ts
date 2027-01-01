import { useSuspense } from '@data-client/react';
import { renderDataHook } from '@data-client/test';
import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, waitFor } from '@testing-library/react';

import { forget, loadSaved, save } from '@/storage/device';

import { setPerDay } from './dailyLimit';
import { getMadeStories, getMadeStory, keptStories, makeStory, storyMaker } from './endpoints';
import type { MadeStory, Notebook } from './types';

// So these don't change when the real plans' numbers do.
let mockMost = 1000;
jest.mock('@/storyMaker/plan', () => ({
  storiesPerDay: {},
  storyPlan: () => ({ most: mockMost }),
}));

const signedIn = { user: { email: 'parent@example.com' } };
let mockSession: typeof signedIn | null = signedIn;
jest.mock('@supabase/supabase-js', () => ({
  createClient: () => ({
    auth: { getSession: async () => ({ data: { session: mockSession } }) },
  }),
}));

const input = { idea: '', mood: 'daytime', grade: 'K', time: 'day' } as const;

/** A tiny made story, with `title` as its only text. */
function madeWith(title: string, n: number): MadeStory {
  return {
    story: { title } as MadeStory['story'],
    kind: 'silly',
    heard: [],
    friends: [],
    entry: { keys: [`key-${n}`], combo: `combo-${n}` },
    place: 'forest',
  };
}

describe('makeStory', () => {
  // These make many stories, so the mocked plan allows plenty unless a test sets a limit.
  beforeEach(() => forget('story-limit'));

  it('never shows a story with a blocked word: it asks again, then gives up', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockResolvedValueOnce(madeWith('The gun', 1));
    make.mockResolvedValueOnce(madeWith('The kite', 2));
    const { made: kept } = await makeStory(input);
    expect(kept.story).toMatchObject({ title: 'The kite', id: kept.id });
    await expect(getMadeStory({ id: kept.id })).resolves.toMatchObject({
      story: kept.story,
      place: 'forest',
      time: 'day',
    });
    expect(loadSaved<Notebook>('story-notebook')?.combos).toEqual(['combo-2']);

    make.mockResolvedValue(madeWith('The gun', 3));
    await expect(makeStory(input)).rejects.toThrow();
    make.mockRestore();
  });

  it('remembers the look of a story made with no looks to pick from', async () => {
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue(madeWith('The kite', 1));
    forget('looks-seen');
    const { made: kept } = await makeStory(input);
    expect(loadSaved('looks-seen')).toEqual([[kept.pictureStyle]]);
    // A look picked on the screen was noted there already.
    await makeStory({ ...input, pictureStyle: kept.pictureStyle });
    expect(loadSaved('looks-seen')).toEqual([[kept.pictureStyle]]);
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
    for (let i = 0; i < keptStories + 2; i++) ids.push((await makeStory(input)).made.id);
    await expect(getMadeStory({ id: ids[0]! })).rejects.toMatchObject({ status: 404 });
    await expect(getMadeStory({ id: ids[1]! })).rejects.toMatchObject({ status: 404 });
    await expect(getMadeStory({ id: ids[2]! })).resolves.toMatchObject({ id: ids[2] });
    await expect(getMadeStory({ id: ids.at(-1)! })).resolves.toMatchObject({ id: ids.at(-1) });
    const shelf = await getMadeStories();
    expect(shelf.map(({ id }) => id)).toEqual(ids.slice(2).reverse());
    make.mockRestore();
  });

  it('drops the oldest from an open shelf when a new one takes its place', async () => {
    const make = jest.spyOn(storyMaker, 'make');
    make.mockImplementation(async () => madeWith('The kite', 1));
    forget('made-stories');
    for (let i = 0; i < keptStories; i++) await makeStory(input);
    const { result, controller } = renderDataHook(() => useSuspense(getMadeStories));
    await waitFor(() => expect(result.current).toHaveLength(keptStories));
    const oldest = result.current.at(-1)!.id;
    let newest = '';
    await act(async () => {
      newest = (await controller.fetch(makeStory, input)).made.id;
    });
    expect(result.current).toHaveLength(keptStories);
    expect(result.current[0]!.id).toBe(newest);
    expect(result.current.map(({ id }) => id)).not.toContain(oldest);
    make.mockRestore();
  });

  it('makes a family that is trying Lullumi one story, and the whole day’s once it signs up', async () => {
    await setPerDay({ perDay: 1 });
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue(madeWith('The kite', 1));
    mockSession = null;
    try {
      await makeStory(input);
      await expect(makeStory(input)).rejects.toThrow('No new story');
      mockSession = signedIn;
      await expect(makeStory(input)).resolves.toBeTruthy();
      await expect(makeStory(input)).rejects.toThrow('No new story');
    } finally {
      mockSession = signedIn;
      make.mockRestore();
    }
  });

  it('makes the extra story once, whatever the day, unless a grown-up picked fewer', async () => {
    mockMost = 1;
    const make = jest.spyOn(storyMaker, 'make').mockResolvedValue(madeWith('The kite', 1));
    jest.useFakeTimers({ now: new Date(2027, 0, 14, 7) });
    save('streak', { extra: true });
    try {
      await makeStory(input);
      await setPerDay({ perDay: 1 });
      await expect(makeStory(input)).rejects.toThrow('No new story');
      await setPerDay({ perDay: null });
      expect((await makeStory(input)).streak).toMatchObject({ extra: false });
      await expect(makeStory(input)).rejects.toThrow('No new story');
      jest.setSystemTime(new Date(2027, 0, 15, 7));
      await makeStory(input);
      await expect(makeStory(input)).rejects.toThrow('No new story');
    } finally {
      mockMost = 1000;
      forget('streak');
      jest.useRealTimers();
      make.mockRestore();
    }
  });

  it('gives the last story of the day to only one of two tabs', async () => {
    await setPerDay({ perDay: 1 });
    const make = jest.spyOn(storyMaker, 'make');
    make.mockImplementation(async () => madeWith('The kite', 1));
    const tries = await Promise.allSettled([makeStory(input), makeStory(input)]);
    expect(tries.map(({ status }) => status)).toEqual(['fulfilled', 'rejected']);
    make.mockRestore();
  });

  it('keeps to the day’s limit, counting only stories that worked, and makes more the next day', async () => {
    await setPerDay({ perDay: 3 });
    const make = jest.spyOn(storyMaker, 'make');
    jest.useFakeTimers({ now: new Date(2026, 11, 24, 20) });
    try {
      make.mockRejectedValueOnce(new Error('no pages'));
      await expect(makeStory(input)).rejects.toThrow('no pages');
      make.mockImplementation(async () => madeWith('The kite', 1));
      for (let i = 1; i <= 3; i++) {
        expect((await makeStory(input)).limit).toMatchObject({ perDay: 3, made: i });
      }
      await expect(makeStory(input)).rejects.toThrow('No new story');
      expect(make).toHaveBeenCalledTimes(4);

      jest.setSystemTime(new Date(2026, 11, 25, 7));
      expect((await makeStory(input)).limit).toMatchObject({ day: '2026-12-25', made: 1 });
    } finally {
      jest.useRealTimers();
      make.mockRestore();
    }
  });
});
