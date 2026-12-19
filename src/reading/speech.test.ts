import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';

import { say } from './speech';

jest.mock('expo-speech', () => ({
  speak: jest.fn(),
  stop: jest.fn(async () => {}),
  isSpeakingAsync: jest.fn(async () => false),
}));

const speak = jest.requireMock<{ speak: jest.Mock }>('expo-speech').speak;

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
