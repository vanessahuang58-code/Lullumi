import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, render } from '@testing-library/react';

import { BackgroundMusic, useCalmMusic, useMusicFadeOut } from './music';

/** A volume knob of the page's sound mixer: remembers where it was last sent. */
class FakeGain {
  readonly context: FakeMixer;
  readonly gain = {
    value: 1,
    setTargetAtTime: (to: number) => void (this.gain.value = to),
  };
  constructor(context: FakeMixer) {
    this.context = context;
  }
  connect() {}
  disconnect() {}
}

/** The page's sound mixer, as far as the music uses it. */
class FakeMixer {
  static last: FakeMixer | undefined;
  readonly currentTime = 0;
  readonly destination = {};
  state: 'suspended' | 'running' = 'suspended';
  readonly gains: FakeGain[] = [];
  readonly started: AudioBuffer[] = [];
  constructor() {
    FakeMixer.last = this;
  }
  createGain() {
    const knob = new FakeGain(this);
    this.gains.push(knob);
    return knob;
  }
  createBufferSource() {
    const voice = {
      buffer: undefined as AudioBuffer | undefined,
      loop: false,
      connect: () => undefined,
      start: () => void this.started.push(voice.buffer!),
      stop: () => undefined,
    };
    return voice;
  }
  decodeAudioData(data: ArrayBuffer) {
    return Promise.resolve(data as unknown as AudioBuffer);
  }
  resume() {
    this.state = 'running';
    return Promise.resolve();
  }
  suspend() {
    this.state = 'suspended';
    return Promise.resolve();
  }
}

jest.mock('expo-router', () => ({
  usePathname: () => '/read',
  useGlobalSearchParams: () => ({}),
}));

jest.mock('expo-asset', () => ({
  Asset: { fromModule: (source: unknown) => ({ uri: `track-${String(source)}` }) },
}));

jest.mock('expo-audio', () => ({
  useAudioPlayer: () => ({ volume: 1, playing: false, play: () => {}, pause: () => {} }),
}));

function Reading({ depth, lightsOut }: { readonly depth: number; readonly lightsOut: boolean }) {
  useCalmMusic(depth);
  return lightsOut ? <LightsOut /> : null;
}

function LightsOut() {
  useMusicFadeOut();
  return null;
}

const music = (depth: number, lightsOut = false) => (
  <BackgroundMusic mode="night" on>
    <Reading depth={depth} lightsOut={lightsOut} />
  </BackgroundMusic>
);

/** Lets the tracks load. */
const loaded = () => act(async () => {});

beforeEach(() => {
  jest.useFakeTimers();
  Object.assign(window, { AudioContext: FakeMixer });
  globalThis.fetch = jest.fn(async (url: string) => ({
    arrayBuffer: async () => url,
  })) as unknown as typeof fetch;
});

afterEach(() => {
  cleanup();
  jest.useRealTimers();
});

describe('night story music', () => {
  it('lets the lullaby give way to the calmest hush as the night goes on', async () => {
    const { rerender } = render(music(0));
    await loaded();
    const mixer = FakeMixer.last!;
    // The whole mix, then the lullaby and the hush.
    const [whole, lullaby, drift] = mixer.gains.slice(-3);
    expect(mixer.started).toHaveLength(2);
    expect(whole?.gain.value).toBe(1);
    expect([lullaby?.gain.value, drift?.gain.value]).toEqual([1, 0]);

    rerender(music(1));
    expect(lullaby?.gain.value).toBeCloseTo(0);
    // The hush comes in quieter than the lullaby was.
    expect(drift?.gain.value).toBeGreaterThan(0.5);
    expect(drift?.gain.value).toBeLessThan(1);
  });

  it('starts on the first tap, since browsers wait for one', async () => {
    render(music(0));
    await loaded();
    const mixer = FakeMixer.last!;
    mixer.state = 'suspended';
    document.body.click();
    expect(mixer.state).toBe('running');
  });

  it('fades away for lights off, even on an iPhone, and stops', async () => {
    const { rerender } = render(music(1));
    await loaded();
    const mixer = FakeMixer.last!;
    // The page keeps one mixer: this story's knobs are the newest three.
    const whole = mixer.gains.at(-3)!;
    rerender(music(1, true));
    act(() => jest.advanceTimersByTime(45_000));
    expect(whole.gain.value).toBeCloseTo(0.5);
    act(() => jest.advanceTimersByTime(45_000));
    expect(mixer.state).toBe('suspended');
  });
});
