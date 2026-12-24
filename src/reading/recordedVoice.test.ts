import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { waitFor } from '@testing-library/react';

import { getRecordings, hush, isSpeaking, narrateAs, prepareNarration, say } from './speech';
import type { Clip } from './recorded';
import { recordingsPending } from './recordedVoice';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
}));

/** Stands in for the browser's sound tools: a recording is the list of its clips. */
const mockRecordingOf =
  jest.fn<
    (
      clips: readonly Clip[],
      folder: string,
      volume: number,
      signal: AbortSignal,
    ) => Promise<unknown>
  >();
jest.mock('./stitch', () => ({
  recordingOf: (...args: Parameters<typeof mockRecordingOf>) => mockRecordingOf(...args),
}));
const recorded = async (clips: readonly Clip[], folder: string) =>
  clips.map((clip) => folder + clip.path).join(' ');

const { speak } = jest.requireMock<{ speak: jest.Mock }>('expo-speech');

const manifest = {
  sentences: { 'Hello, {name}.': ['a1', '{name}', 'a2'], 'The end.': ['b1'] },
  names: ['Emma'],
};

/** The audio element the storyteller made, with what it was asked to play. */
let element: HTMLAudioElement | undefined;
const played: string[] = [];
const play = jest.fn(async () => {});
const originalFetch = globalThis.fetch;
const originalAudio = globalThis.Audio;

/** Resolves once these clips play, as one recording. */
const started = (...clips: string[]) =>
  waitFor(() => expect(played.at(-1)).toBe(clips.map((clip) => `/narration/${clip}`).join(' ')));

beforeEach(async () => {
  played.length = 0;
  play.mockReset().mockImplementation(async () => {});
  speak.mockClear();
  mockRecordingOf.mockReset().mockImplementation(recorded);
  URL.createObjectURL = (recording) => recording as unknown as string;
  URL.revokeObjectURL = () => {};
  globalThis.fetch = jest.fn(async () => ({
    ok: true,
    json: async () => manifest,
  })) as unknown as typeof fetch;
  globalThis.Audio = function () {
    element = document.createElement('audio');
    element.pause = () => {};
    element.play = () => {
      played.push(element?.getAttribute('src') ?? '');
      return play();
    };
    return element;
  } as unknown as typeof Audio;
  prepareNarration(getRecordings);
  await waitFor(() => expect(recordingsPending()).toBeUndefined());
  narrateAs({ voice: 'day', name: 'Emma', page: 0, pages: 20 });
});

afterEach(() => {
  hush();
  globalThis.fetch = originalFetch;
  globalThis.Audio = originalAudio;
});

const end = () => element?.onended?.(new Event('ended'));

describe('say with recordings', () => {
  it('plays the clips as one recording, then reports the end once', async () => {
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    expect(await isSpeaking()).toBe(true);
    await started('day/a1', 'day/names/emma', 'day/a2');
    expect(onDone).not.toHaveBeenCalled();
    end();
    end();
    expect(onDone.mock.calls).toEqual([['said']]);
    expect(speak).not.toHaveBeenCalled();
    expect(await isSpeaking()).toBe(false);
  });

  it('plays night’s blend, slower and softer near the end of the book', async () => {
    narrateAs({ voice: 'night', name: 'Emma', page: 19, pages: 20 });
    say('The end.');
    await started('night/b1');
    expect(element?.playbackRate).toBeLessThan(1);
    expect(mockRecordingOf.mock.lastCall?.[2]).toBeLessThan(1);
  });

  it('ends as cut when other words come first, and plays no more of it', async () => {
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    await started('day/a1', 'day/names/emma', 'day/a2');
    say('zebra');
    expect(onDone.mock.calls).toEqual([['cut']]);
    end();
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it('never starts a recording that was cut off while it loaded', async () => {
    say('The end.');
    hush();
    await waitFor(() => expect(mockRecordingOf.mock.lastCall?.[3].aborted).toBe(true));
    await Promise.resolve();
    expect(played).toEqual([]);
    expect(speak).not.toHaveBeenCalled();
  });

  it('waits for a long recording, and only gives up on one that goes silent', async () => {
    const onDone = jest.fn();
    jest.useFakeTimers();
    say('Hello, Emma.', { onDone });
    await jest.advanceTimersByTimeAsync(0);
    // Two words get 11.4 s from when the recording last moved on.
    element?.ontimeupdate?.(new Event('timeupdate'));
    jest.advanceTimersByTime(11_000);
    element?.ontimeupdate?.(new Event('timeupdate'));
    jest.advanceTimersByTime(11_000);
    expect(onDone).not.toHaveBeenCalled();
    jest.advanceTimersByTime(500);
    expect(onDone.mock.calls).toEqual([['said']]);
    jest.useRealTimers();
  });

  it.each([
    ['play', () => play.mockRejectedValueOnce(new Error('NotAllowed'))],
    ['load', () => mockRecordingOf.mockRejectedValueOnce(new Error('offline'))],
  ])('leaves the words to the device when the recordings can’t %s', async (_, fail) => {
    fail();
    const onDone = jest.fn();
    say('The end.', { onDone });
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    expect(speak.mock.lastCall?.[0]).toBe('The end.');
    expect(onDone).not.toHaveBeenCalled();
    (speak.mock.lastCall?.[1] as { onDone: () => void }).onDone();
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('uses the device for a name that was not recorded', () => {
    narrateAs({ voice: 'day', name: 'Zephyrine', page: 0, pages: 20 });
    say('Hello, Zephyrine.');
    expect(speak).toHaveBeenCalledTimes(1);
  });
});

describe('getRecordings', () => {
  afterEach(() => {
    jest.dontMock('expo-constants');
  });

  /** Where a preview finds the recordings when its own list gives `own`. */
  async function foundFrom(own: () => Promise<unknown>) {
    const fetched = jest.fn(async (url: string) =>
      url.includes('/pr-preview/') ? own() : { ok: true, json: async () => manifest },
    );
    let folder = '';
    await jest.isolateModulesAsync(async () => {
      jest.doMock('expo-constants', () => ({
        __esModule: true,
        default: { expoConfig: { experiments: { baseUrl: '/Site/pr-preview/pr-1' } } },
      }));
      const preview = jest.requireActual<typeof import('./recordedVoice')>('./recordedVoice');
      globalThis.fetch = fetched as unknown as typeof fetch;
      folder = (await preview.getRecordings()).folder;
    });
    return folder;
  }

  it.each([
    ['has none', async () => ({ ok: false })],
    ['can’t be reached', async () => Promise.reject(new Error('offline'))],
  ])('plays the live site’s when a preview %s', async (_, own) => {
    expect(await foundFrom(own)).toBe('/Site/narration/');
  });

  it('plays a preview’s own when it has them', async () => {
    const own = async () => ({ ok: true, json: async () => manifest });
    expect(await foundFrom(own)).toBe('/Site/pr-preview/pr-1/narration/');
  });
});
