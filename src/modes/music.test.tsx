import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, render } from '@testing-library/react';

import { BackgroundMusic, useMusicFadeOut, useMusicPaused } from './music';

interface FakePlayer {
  volume: number;
  playing: boolean;
  play: () => void;
  pause: () => void;
}

let mockPath = '/';
let mockParams: { story?: string } = {};
const mockPlayers: FakePlayer[] = [];

jest.mock('expo-router', () => ({
  usePathname: () => mockPath,
  useGlobalSearchParams: () => mockParams,
}));

jest.mock('expo-audio', () => {
  const { useState } = jest.requireActual<typeof import('react')>('react');
  return {
    useAudioPlayer: () =>
      useState(() => {
        const player: FakePlayer = {
          volume: 1,
          playing: false,
          play: () => void (player.playing = true),
          pause: () => void (player.playing = false),
        };
        mockPlayers.push(player);
        return player;
      })[0],
  };
});

function LightsOut() {
  useMusicFadeOut();
  return null;
}

function Microphone({ on }: { readonly on: boolean }) {
  useMusicPaused(on);
  return null;
}

const music = ({ on = true, lightsOut = false } = {}) => (
  <BackgroundMusic mode="day" on={on}>
    {lightsOut && <LightsOut />}
  </BackgroundMusic>
);
const show = (hidden: boolean) => {
  jest.spyOn(document, 'hidden', 'get').mockReturnValue(hidden);
  document.dispatchEvent(new Event('visibilitychange'));
};
const withMic = (on: boolean) => (
  <BackgroundMusic mode="day" on>
    <Microphone on={on} />
  </BackgroundMusic>
);
const settle = () => act(() => jest.advanceTimersByTime(1500));

beforeEach(() => {
  jest.useFakeTimers();
  mockPath = '/';
  mockParams = {};
  mockPlayers.length = 0;
});

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

describe('background music', () => {
  it('plays the softer tune in a story the family made, and the beat while they make one', () => {
    mockPath = '/make';
    const { rerender } = render(music());
    settle();
    const [beat, tune] = mockPlayers;
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);

    mockParams = { story: 'made-1' };
    rerender(music());
    settle();
    expect([beat?.playing, tune?.playing]).toEqual([false, true]);
  });

  it('plays the beat on the app’s screens and the softer tune inside a story', () => {
    const { rerender } = render(music());
    settle();
    const [beat, tune] = mockPlayers;
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);

    mockPath = '/read';
    rerender(music());
    settle();
    expect([beat?.playing, tune?.playing]).toEqual([false, true]);
    expect(tune?.volume).toBe(1);

    mockPath = '/library';
    rerender(music());
    settle();
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);
    expect(beat?.volume).toBe(1);
  });

  it('stops while a microphone listens, and comes back after', () => {
    const { rerender } = render(withMic(false));
    settle();
    const beat = mockPlayers[0];
    rerender(withMic(true));
    expect(beat?.playing).toBe(false);
    rerender(withMic(false));
    expect(beat?.playing).toBe(true);
  });

  it('stays quiet when a microphone stops in a hidden tab, until the tab is back', () => {
    const { rerender } = render(withMic(false));
    settle();
    const beat = mockPlayers[0];
    rerender(withMic(true));
    show(true);
    rerender(withMic(false));
    expect(beat?.playing).toBe(false);
    show(false);
    expect(beat?.playing).toBe(true);
    jest.restoreAllMocks();
  });

  it('rests while the phone is locked or another app is open, and goes on after', () => {
    render(music());
    settle();
    const [beat, tune] = mockPlayers;
    show(true);
    expect(beat?.playing).toBe(false);
    show(false);
    // Only the one that was playing comes back.
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);
    jest.restoreAllMocks();
  });

  it('is silent when a grown-up turned it off', () => {
    render(music({ on: false }));
    settle();
    expect(mockPlayers).toHaveLength(0);
  });

  it('fades the story’s tune once the lights are out, and the music is on', () => {
    mockPath = '/read';
    const { rerender } = render(music());
    settle();
    const tune = mockPlayers[1];
    rerender(music({ lightsOut: true }));
    act(() => jest.advanceTimersByTime(45_000));
    expect(tune?.volume).toBeCloseTo(0.5);
    expect(tune?.playing).toBe(true);

    // iPhone browsers ignore the volume, so the tune has to stop, not only go quiet.
    act(() => jest.advanceTimersByTime(45_000));
    expect(tune?.playing).toBe(false);
    rerender(music());
    expect([tune?.playing, tune?.volume]).toEqual([true, 1]);

    rerender(music({ on: false }));
    settle();
    const left = tune?.volume;
    rerender(music({ on: false, lightsOut: true }));
    act(() => jest.advanceTimersByTime(45_000));
    expect(tune?.volume).toBe(left);
  });
});
