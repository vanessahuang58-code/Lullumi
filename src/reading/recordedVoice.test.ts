import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { waitFor } from '@testing-library/react';

import { prepareName, prepareNarration } from './recordedVoice';
import { hush, isSpeaking, narrateAs, say } from './speech';
import { lineFile, type Clip } from './recorded';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'here', name: 'Here', language: 'en-US', localService: true },
  ]),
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
  ...jest.requireActual<typeof import('./stitch')>('./stitch'),
  recordingOf: (...args: Parameters<typeof mockRecordingOf>) => mockRecordingOf(...args),
}));
const recorded = async (clips: readonly Clip[], folder: string) =>
  clips.map((clip) => folder + clip.file).join(' ');

const { speak } = jest.requireMock<{ speak: jest.Mock }>('expo-speech');

const lines: Readonly<Record<string, readonly (string | number)[]>> = {
  'Hello, {name}.': ['a1', 0.1, '{name}', 'a2'],
  'The end.': ['b1'],
  'The rose nods.': ['c1'],
  'Rose nods.': ['c2'],
  'Fast asleep.': ['d1'],
  'Wide awake.': ['e1'],
  jars: ['f1'],
};

/** What the site answers for each file asked for. */
const site = jest.fn(async (path: string): Promise<unknown> => {
  if (path.endsWith('names.json')) return { names: ['Emma', 'Rose'], namesPerFile: 50 };
  return Object.fromEntries(
    Object.entries(lines).filter(([sentence]) => path.endsWith(`/${lineFile(sentence)}`)),
  );
});
const siteAnswers = site.getMockImplementation()!;
const asked = () => site.mock.calls.map(([path]) => path);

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
  site.mockReset().mockImplementation(siteAnswers);
  globalThis.fetch = jest.fn(async (path: string) => ({
    ok: true,
    json: () => site(path),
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
  narrateAs({ time: 'day', name: 'Emma', page: 0, pages: 20 });
  await prepareNarration('Hello, {name}. The end.');
  await prepareNarration('zebra');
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

  it('says a tapped word, and says it more slowly when asked', async () => {
    say('Jars');
    await started('heart/f1.mp3');
    expect(element?.playbackRate).toBe(1);
    say('Jars', { slow: true });
    await waitFor(() => expect(played.length).toBeGreaterThan(1));
    await waitFor(() => expect(element?.playbackRate).toBeLessThan(1));
    expect(speak).not.toHaveBeenCalled();
  });

  it('reads slower and softer at night, near the end of the book', async () => {
    narrateAs({ time: 'night', name: 'Emma', page: 19, pages: 20 });
    say('The end.');
    await started('heart/b1.mp3');
    expect(element?.playbackRate).toBeLessThan(1);
    expect(mockRecordingOf.mock.lastCall?.[2]).toBeLessThan(1);
  });

  it('reads quieter, not slower, as the night settles', async () => {
    narrateAs({ time: 'night', name: 'Emma', page: 0, pages: 20, loudness: 0.8 });
    say('The end.');
    await started('heart/b1.mp3');
    expect(element?.playbackRate).toBe(1);
    expect(mockRecordingOf.mock.lastCall?.[2]).toBeCloseTo(0.8);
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

describe('prepareNarration', () => {
  it('fetches only the lists with the words, once, and never says the name', async () => {
    await prepareNarration('Hello, Emma. The rose nods.');
    expect(asked()).toEqual([`/narration/${lineFile('The rose nods.')}`]);
    expect(prepareNarration('The rose nods.')).toBeUndefined();
    expect(asked()).toHaveLength(1);
  });

  it('finds a name that is a word of the story, from the words as written', async () => {
    narrateAs({ time: 'day', name: 'Rose', page: 0, pages: 20 });
    await prepareNarration('Rose nods.\nHello, {name}.', true);
    say('Rose nods.');
    await started('heart/c2.mp3');
    expect(asked()).not.toContain(`/narration/${lineFile('Hello, Rose.')}`);
  });

  it('stays quiet while the list is slow, then plays the recording', async () => {
    let arrive = () => {};
    site.mockImplementation(async (path) => {
      await new Promise<void>((resolve) => (arrive = resolve));
      return siteAnswers(path);
    });
    const onDone = jest.fn();
    jest.useFakeTimers();
    say('Fast asleep.', { onDone });
    await jest.advanceTimersByTimeAsync(14_000);
    expect(speak).not.toHaveBeenCalled();
    expect(onDone).not.toHaveBeenCalled();
    jest.useRealTimers();
    arrive();
    await started('heart/d1.mp3');
    expect(speak).not.toHaveBeenCalled();
  });

  it('leaves the words to the device after a failure, and tries again next time', async () => {
    site.mockRejectedValue(new Error('offline'));
    say('Wide awake.');
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    site.mockImplementation(siteAnswers);
    say('Wide awake.');
    await started('heart/e1.mp3');
    expect(speak).toHaveBeenCalledTimes(1);
  });
});

describe('prepareName', () => {
  it('gets the files the name shares with others', async () => {
    await prepareName();
    expect(asked()).toEqual(
      ['0', '0-s', '0-end'].map((file) => `/narration/heart/names/${file}.json`),
    );
  });
});

describe('a preview', () => {
  afterEach(() => {
    jest.dontMock('expo-constants');
  });

  it('plays its own recordings, from its own folder', async () => {
    await jest.isolateModulesAsync(async () => {
      jest.doMock('expo-constants', () => ({
        __esModule: true,
        default: { expoConfig: { experiments: { baseUrl: '/pr-1' } } },
      }));
      const preview = jest.requireActual<typeof import('./recordedVoice')>('./recordedVoice');
      await preview.prepareNarration('The end.');
      expect(asked()).toEqual([`/pr-1/narration/${lineFile('The end.')}`]);
    });
  });
});
