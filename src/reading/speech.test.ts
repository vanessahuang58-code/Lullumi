import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { hush, privateVoice, say } from './speech';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
  // Like a browser with no voices, which never answers.
  getAvailableVoicesAsync: jest.fn(() => new Promise(() => {})),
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
      { identifier: 'away', language: 'zh-CN', localService: false },
      { identifier: 'here', language: 'zh-TW', localService: true },
    ]);
    say('从前', { language: 'zh' });
    await jest.advanceTimersByTimeAsync(0);
    expect(speak.mock.lastCall?.[1]).toMatchObject({ voice: 'here' });
  });

  it('leaves the voice to the device when it never lists its voices', async () => {
    say('Buenas noches', { language: 'es' });
    await jest.advanceTimersByTimeAsync(1000);
    expect(speak.mock.lastCall).toMatchObject([
      'Buenas noches',
      { language: 'es-US', voice: undefined },
    ]);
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

  it('gives slow words twice as long', () => {
    const onDone = jest.fn();
    say('cat', { slow: true, onDone });
    jest.advanceTimersByTime(700 + 10_000);
    expect(onDone).not.toHaveBeenCalled();
    jest.advanceTimersByTime(700);
    expect(onDone).toHaveBeenCalledTimes(1);
  });
});

describe('privateVoice', () => {
  it('never picks a voice that sends the words away', async () => {
    const away = { identifier: 'away', language: 'en-US', localService: false };
    getAvailableVoicesAsync.mockImplementationOnce(async () => [
      away,
      { identifier: 'here', language: 'en-GB', localService: true },
    ]);
    expect(await privateVoice()).toBe('here');
    getAvailableVoicesAsync.mockImplementationOnce(async () => [away]);
    expect(await privateVoice()).toBeUndefined();
  });

  it('picks a calm voice over the joke voices Macs list first', async () => {
    getAvailableVoicesAsync.mockImplementationOnce(async () => [
      { identifier: 'joke', name: 'Bad News', language: 'en-US', localService: true },
      { identifier: 'calm', name: 'Samantha', language: 'en-US', localService: true },
    ]);
    expect(await privateVoice()).toBe('calm');
  });

  it('is the voice that says the words', () => {
    say('A dragon named Sparkle', { voice: 'here' });
    expect(speak.mock.lastCall).toEqual([
      'A dragon named Sparkle',
      expect.objectContaining({ voice: 'here' }),
    ]);
  });
});
