import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { waitFor } from '@testing-library/react';

import { getRecordings, hush, isSpeaking, narrateAs, prepareNarration, say } from './speech';
import { recordingsPending } from './recordedVoice';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
}));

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

/** Resolves once the list of recordings is in and the first clip has started. */
const started = (clip: string) =>
  waitFor(() => expect(played.at(-1)).toBe(`/narration/${clip}.mp3`));

beforeEach(async () => {
  played.length = 0;
  play.mockReset().mockImplementation(async () => {});
  speak.mockClear();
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
  it('plays the clips in order, then reports the end once', async () => {
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    await started('day/a1');
    expect(await isSpeaking()).toBe(true);
    end();
    end();
    expect(played.slice(-3)).toEqual([
      '/narration/day/a1.mp3',
      '/narration/day/names/emma.mp3',
      '/narration/day/a2.mp3',
    ]);
    expect(onDone).not.toHaveBeenCalled();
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
    expect(element?.volume).toBeLessThan(1);
  });

  it('ends as cut when other words come first, and plays no more of it', async () => {
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    await started('day/a1');
    say('zebra');
    expect(onDone.mock.calls).toEqual([['cut']]);
    end();
    expect(played.at(-1)).toBe('/narration/day/a1.mp3');
    expect(speak).toHaveBeenCalledTimes(1);
  });

  it('waits for a long recording, and only gives up on one that goes silent', async () => {
    jest.useFakeTimers();
    const onDone = jest.fn();
    say('Hello, Emma.', { onDone });
    // Two words get 11.4 s from the last clip that began.
    element?.onplaying?.(new Event('playing'));
    jest.advanceTimersByTime(11_000);
    end();
    element?.onplaying?.(new Event('playing'));
    jest.advanceTimersByTime(11_000);
    expect(onDone).not.toHaveBeenCalled();
    jest.advanceTimersByTime(500);
    expect(onDone.mock.calls).toEqual([['said']]);
    jest.useRealTimers();
  });

  it('leaves the words to the device when a clip can’t play', async () => {
    play.mockRejectedValueOnce(new Error('NotAllowed'));
    const onDone = jest.fn();
    say('The end.', { onDone });
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    expect(onDone).not.toHaveBeenCalled();
    (speak.mock.lastCall?.[1] as { onDone: () => void }).onDone();
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('leaves only the words still to say to the device when a later clip can’t play', async () => {
    say('The end. Hello, Emma.');
    play.mockRejectedValueOnce(new Error('offline'));
    end();
    await waitFor(() => expect(speak).toHaveBeenCalledTimes(1));
    expect(speak.mock.lastCall?.[0]).toBe('Hello, Emma.');
  });

  it('uses the device for a name that was not recorded', () => {
    narrateAs({ voice: 'day', name: 'Zephyrine', page: 0, pages: 20 });
    say('Hello, Zephyrine.');
    expect(speak).toHaveBeenCalledTimes(1);
  });
});

describe('getRecordings', () => {
  const respond = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = respond;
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
