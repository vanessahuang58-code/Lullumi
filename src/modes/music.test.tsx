import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, render } from '@testing-library/react';

import { BackgroundMusic } from './music';

interface FakePlayer {
  volume: number;
  playing: boolean;
  play: () => void;
  pause: () => void;
}

let mockPath = '/';
const mockPlayers: FakePlayer[] = [];

jest.mock('expo-router', () => ({ usePathname: () => mockPath }));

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

const music = (on = true) => (
  <BackgroundMusic mode="day" on={on}>
    {null}
  </BackgroundMusic>
);
const settle = () => act(() => jest.advanceTimersByTime(1500));

beforeEach(() => {
  jest.useFakeTimers();
  mockPath = '/';
  mockPlayers.length = 0;
});

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

describe('background music', () => {
  it('plays the beat on the app’s screens and the softer tune inside a story', () => {
    const { rerender } = render(music());
    settle();
    const [beat, tune] = mockPlayers;
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);

    mockPath = '/read';
    rerender(music());
    settle();
    expect([beat?.playing, tune?.playing]).toEqual([false, true]);
    expect(tune?.volume).toBeCloseTo(0.3);

    mockPath = '/library';
    rerender(music());
    settle();
    expect([beat?.playing, tune?.playing]).toEqual([true, false]);
    expect(beat?.volume).toBeCloseTo(0.28);
  });

  it('is silent when a grown-up turned it off', () => {
    render(music(false));
    settle();
    expect(mockPlayers).toHaveLength(0);
  });
});
