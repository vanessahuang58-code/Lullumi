import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { waitFor } from '@testing-library/react';

import { getRecordings, prepareNarration, recordingsPending } from './recordedVoice';
import { hush, isSpeaking, narrateAs, say } from './speech';
import type { Clip } from './recorded';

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
  clips.map((clip) => folder + clip.file).join(' ');

const { speak } = jest.requireMock<{ speak: jest.Mock }>('expo-speech');

const manifest = {
  sentences: { 'Hello, {name}.': ['a1', 0.1, '{name}', 'a2'], 'The end.': ['b1'] },
  names: ['Emma'],
  namesPerFile: 50,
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
  narrateAs({ time: 'day', name: 'Emma', page: 0, pages: 20 });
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
    await started('heart/a1.mp3', 'heart/names/0.json', 'heart/a2.mp3');
    expect(onDone).not.toHaveBeenCalled();
    end();
    end();
    expect(onDone.mock.calls).toEqual([['said']]);
    expect(speak).not.toHaveBeenCalled();
    expect(await isSpeaking()).toBe(false);
  });

  it('reads slower and softer at night, near the end of the book', async () => {
    narrateAs({ time: 'night', name: 'Emma', page: 19, pages: 20 });
    say('The end.');
    await started('heart/b1.mp3');
    expect(element?.playbackRate).toBeLessThan(1);
    expect(mockRecordingOf.mock.lastCall?.[2]).toBeLessThan(1);
  });

  it('ends as cut when other words come first, and plays no more of it', async () => {
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    await started('heart/a1.mp3', 'heart/names/0.json', 'heart/a2.mp3');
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

  it('uses the device for only the sentence with a name that was not recorded', async () => {
    narrateAs({ time: 'day', name: 'Zephyrine', page: 0, pages: 20 });
    const onDone = jest.fn();
    say('Hello, Zephyrine. The end.', { onDone });
    expect(speak.mock.calls.map(([words]) => words)).toEqual(['Hello, Zephyrine.']);
    (speak.mock.lastCall?.[1] as { onDone: () => void }).onDone();
    await started('heart/b1.mp3');
    expect(onDone).not.toHaveBeenCalled();
    end();
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('leaves only a part whose recordings can’t load to the device', async () => {
    narrateAs({ time: 'day', name: 'Zephyrine', page: 0, pages: 20 });
    mockRecordingOf.mockRejectedValueOnce(new Error('offline'));
    say('Hello, Zephyrine. The end.');
    (speak.mock.lastCall?.[1] as { onDone: () => void }).onDone();
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(2));
    expect(speak.mock.lastCall?.[0]).toBe('The end.');
  });

  it('says no more once hushed during the device’s part', () => {
    narrateAs({ time: 'day', name: 'Zephyrine', page: 0, pages: 20 });
    say('Hello, Zephyrine. The end.');
    hush();
    (speak.mock.lastCall?.[1] as { onDone: () => void }).onDone();
    expect(mockRecordingOf).not.toHaveBeenCalled();
  });
});

describe('getRecordings', () => {
  afterEach(() => {
    jest.dontMock('expo-constants');
  });

  it('plays a preview’s own recordings, from its own folder', async () => {
    const fetched = jest.fn(async () => ({ ok: true, json: async () => manifest }));
    await jest.isolateModulesAsync(async () => {
      jest.doMock('expo-constants', () => ({
        __esModule: true,
        default: { expoConfig: { experiments: { baseUrl: '/pr-1' } } },
      }));
      const preview = jest.requireActual<typeof import('./recordedVoice')>('./recordedVoice');
      globalThis.fetch = fetched as unknown as typeof fetch;
      expect((await preview.getRecordings()).folder).toBe('/pr-1/narration/');
    });
  });
});
