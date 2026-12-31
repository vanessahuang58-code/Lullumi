import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { hasDeviceVoice, hush, say } from './speech';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
  getAvailableVoicesAsync: jest.fn(async () => [
    { identifier: 'here', name: 'Here', language: 'en-US', localService: true },
  ]),
}));

const { speak, stop, getAvailableVoicesAsync } = jest.requireMock<{
  speak: jest.Mock;
  stop: jest.Mock;
  getAvailableVoicesAsync: jest.Mock;
}>('expo-speech');

/** The voice events say() handed the device for its last words. */
const events = () =>
  speak.mock.lastCall?.[1] as { onDone: () => void; onStopped: () => void; onError: () => void };

describe('say', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('reports the end once, and says when other words cut in', () => {
    const onDone = jest.fn();
    say('Once upon a time', { onDone });
    const first = events();
    say('elephant');
    // Browsers report a cut-off voice as finished or failed too.
    first.onDone();
    first.onError();
    expect(onDone.mock.calls).toEqual([['cut']]);
  });

  it('reports words the device stopped, or hush stopped, as cut', () => {
    const stopped = jest.fn();
    say('Once upon a time', { onDone: stopped });
    events().onStopped();
    const hushed = jest.fn();
    say('The end', { onDone: hushed });
    hush();
    expect([stopped.mock.calls, hushed.mock.calls]).toEqual([[['cut']], [['cut']]]);
  });

  it('lets cut-off words hand over to new words without stopping them', () => {
    say('Page words', { onDone: () => say('Goodnight') });
    stop.mockClear();
    hush();
    expect(stop).toHaveBeenCalledTimes(2);
    // The hand-over's own stop came first; nothing stopped it afterwards.
    expect(speak.mock.lastCall?.[0]).toBe('Goodnight');
    expect(stop.mock.invocationCallOrder.at(-1)!).toBeLessThan(
      speak.mock.invocationCallOrder.at(-1)!,
    );
  });

  it('picks a voice on the device over one that sends the words away', async () => {
    getAvailableVoicesAsync.mockImplementationOnce(async () => [
      { identifier: 'away', name: 'Away', language: 'zh-CN', localService: false },
      { identifier: 'here', name: 'Here', language: 'zh-TW', localService: true },
    ]);
    say('从前', { language: 'zh' });
    await jest.advanceTimersByTimeAsync(0);
    expect(speak.mock.lastCall?.[1]).toMatchObject({ voice: 'here' });
  });

  it('hands back a stop that leaves words said later alone', () => {
    const stopPage = say('The page');
    say('elephant');
    stop.mockClear();
    stopPage();
    expect(stop).not.toHaveBeenCalled();
    say('The page')();
    expect(stop).toHaveBeenCalledTimes(2);
  });

  it('says words to the end when nothing cuts in', () => {
    const onDone = jest.fn();
    say('Goodnight', { onDone });
    events().onDone();
    say('Sleep tight');
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('counts a failed voice as done, so nothing waits on it', () => {
    const onDone = jest.fn();
    say('Hello', { onDone });
    events().onError();
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('counts a silent voice as done once the words had time to be said', () => {
    const onDone = jest.fn();
    say('one two three', { onDone });
    jest.advanceTimersByTime(3 * 700 + 9_999);
    expect(onDone).not.toHaveBeenCalled();
    jest.advanceTimersByTime(1);
    expect(onDone.mock.calls).toEqual([['said']]);
  });

  it('has the device say a part of a word as it is written, not as it is listed', () => {
    say('dow', { slow: true, recorded: 'win[dow]' });
    expect(speak.mock.lastCall?.[0]).toBe('dow');
  });

  it('gives slow words twice as long', () => {
    const onDone = jest.fn();
    say('cat', { slow: true, onDone });
    jest.advanceTimersByTime(700 + 10_000);
    expect(onDone).not.toHaveBeenCalled();
    jest.advanceTimersByTime(700);
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});

describe('hasDeviceVoice', () => {
  it('counts only a voice that works on the device itself', async () => {
    const away = { identifier: 'away', name: 'Google', language: 'en-US', localService: false };
    const here = { identifier: 'here', name: 'Here', language: 'en-GB', localService: true };
    getAvailableVoicesAsync.mockImplementationOnce(async () => [away]);
    expect(await hasDeviceVoice()).toBe(false);
    getAvailableVoicesAsync.mockImplementationOnce(async () => [away, here]);
    expect(await hasDeviceVoice()).toBe(true);
  });
});

describe('the voice of say', () => {
  const playClips = jest.fn();
  /** A fresh copy of say(), in a browser that lists these voices. */
  const sayWith = (voices: () => Promise<object[]>, hasRecordings = true) => {
    getAvailableVoicesAsync.mockImplementation(voices);
    let fresh!: typeof import('./speech');
    jest.isolateModules(() => {
      jest.doMock('expo-speech', () => ({
        speak,
        stop,
        getAvailableVoicesAsync,
        isSpeakingAsync: async () => false,
      }));
      jest.doMock('./recordedVoice', () => ({
        hasRecordings,
        prepareNarration: () => undefined,
        partsOf: (words: string) =>
          words === 'Recorded.' ? [{ words, clips: ['clip'] }] : [{ words }],
        playClips,
        stopClips: () => {},
      }));
      fresh = require('./speech');
    });
    return fresh.say;
  };
  const away = { identifier: 'away', name: 'Google', language: 'en-US', localService: false };
  const joke = { identifier: 'joke', name: 'Bad News', language: 'en-US', localService: true };
  const calm = { identifier: 'calm', name: 'Samantha', language: 'en-US', localService: true };

  beforeEach(() => {
    jest.useFakeTimers();
    speak.mockClear();
    playClips.mockClear();
  });
  afterEach(() => {
    jest.useRealTimers();
  });

  it('reads English in a calm voice on the device, and at once the next time', async () => {
    const freshSay = sayWith(async () => [away, joke, calm]);
    freshSay('Mia waved.');
    await jest.advanceTimersByTimeAsync(0);
    expect(speak.mock.lastCall).toMatchObject(['Mia waved.', { voice: 'calm' }]);
    freshSay('Goodnight.');
    expect(speak.mock.lastCall).toMatchObject(['Goodnight.', { voice: 'calm' }]);
  });

  it('plays the words’ own sound on the website, and says them in the iPhone app', async () => {
    sayWith(async () => [calm])('Win a star.', { sound: 7 });
    expect(playClips.mock.lastCall?.[0]).toEqual([{ file: expect.any(String), pause: 0 }]);
    playClips.mockClear();
    sayWith(async () => [calm], false)('Win a star.', { sound: 7 });
    await jest.advanceTimersByTimeAsync(0);
    expect(playClips).not.toHaveBeenCalled();
    expect(speak.mock.lastCall?.[0]).toBe('Win a star.');
  });

  it.each([
    ['lists only voices that send words away', async () => [away], 0],
    ['never lists its voices', () => new Promise<object[]>(() => {}), 500],
  ])('stays quiet for the reading time when it %s', async (_, voices, listMs) => {
    const onDone = jest.fn();
    sayWith(voices)('Mia waved.', { onDone });
    await jest.advanceTimersByTimeAsync(listMs + 2 * 700 - 1);
    expect(onDone).not.toHaveBeenCalled();
    await jest.advanceTimersByTimeAsync(1);
    expect(onDone.mock.calls).toEqual([['said']]);
    expect(speak).not.toHaveBeenCalled();
  });

  it('plays a recording, unless only the device may say the words', async () => {
    const freshSay = sayWith(async () => [calm]);
    await jest.advanceTimersByTimeAsync(0);
    freshSay('Recorded.');
    expect(playClips).toHaveBeenCalledTimes(1);
    expect(speak).not.toHaveBeenCalled();
    freshSay('Recorded.', { deviceOnly: true });
    expect(playClips).toHaveBeenCalledTimes(1);
    expect(speak.mock.lastCall).toMatchObject(['Recorded.', { voice: 'calm' }]);
  });

  it('uses a voice that was listed late for the next words', async () => {
    const freshSay = sayWith(
      () => new Promise((resolve) => setTimeout(() => resolve([calm]), 900)),
    );
    freshSay('Mia waved.');
    await jest.advanceTimersByTimeAsync(1000);
    expect(speak).not.toHaveBeenCalled();
    freshSay('Goodnight.');
    expect(speak.mock.lastCall).toMatchObject(['Goodnight.', { voice: 'calm' }]);
  });

  it('finds a voice again when the browser’s list changes', async () => {
    const synthesis = new EventTarget();
    Object.defineProperty(window, 'speechSynthesis', { value: synthesis, configurable: true });
    let listed: object[] = [calm];
    const freshSay = sayWith(async () => listed);
    await jest.advanceTimersByTimeAsync(0);
    listed = [away];
    synthesis.dispatchEvent(new Event('voiceschanged'));
    freshSay('Mia waved.');
    await jest.advanceTimersByTimeAsync(0);
    expect(speak).not.toHaveBeenCalled();
    Reflect.deleteProperty(window, 'speechSynthesis');
  });
});
