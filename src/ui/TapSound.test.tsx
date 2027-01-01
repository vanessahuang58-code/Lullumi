import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';

import { setSoundsOff } from '@/crew/sounds';

import { soundsNow } from './ownSound';
import { TapSound } from './TapSound.web';
import { tapSounds } from './tapSounds';

let mockPath = '/';
let mockMode = 'day';
let mockMusic = true;
let mockSpeaking = false;
/** What played: which file, and how loud. */
const played: { file: string; volume: number }[] = [];

jest.mock('expo-router', () => ({ usePathname: () => mockPath }));
jest.mock('@/modes/useMode', () => ({
  useTimeOfDay: () => ({ mode: mockMode, settings: { music: mockMusic } }),
}));
jest.mock('@/reading/speech', () => ({ isSpeaking: async () => mockSpeaking }));
jest.mock('@/assets/sounds/tap-pop.mp3', () => 'pop');
jest.mock('@/assets/sounds/tap-twinkle.mp3', () => 'twinkle');
jest.mock('expo-asset', () => ({ Asset: { fromModule: (uri: string) => ({ uri }) } }));

class FakeContext {
  state = 'running';
  destination = {};
}
class FakeDecoder {
  decodeAudioData = async (file: string) => file;
}
class FakeSource {
  #file: string;
  constructor(_: unknown, { buffer }: { buffer: string }) {
    this.#file = buffer;
  }
  connect(gain: FakeGain) {
    played.push({ file: this.#file, volume: gain.volume });
    return gain;
  }
  start() {}
}
class FakeGain {
  volume: number;
  constructor(_: unknown, { gain }: { gain: number }) {
    this.volume = gain;
  }
  connect() {}
}

function show() {
  render(
    <>
      <TapSound />
      <p>words</p>
      <button>Go</button>
      <button disabled>Later</button>
      <button onClick={soundsNow}>Moo</button>
      <div data-taps="quiet">
        <button>Next page</button>
      </div>
      <div data-taps="pop">
        <button>Curly hair</button>
      </div>
    </>,
  );
}

async function tap(name: string) {
  fireEvent.click(screen.getByText(name));
  await act(() => new Promise((resolve) => setTimeout(resolve, 20)));
}

describe('TapSound', () => {
  beforeEach(() => {
    [mockPath, mockMode, mockMusic, mockSpeaking] = ['/', 'day', true, false];
    played.length = 0;
    // No sound of an earlier test still counts.
    jest.spyOn(Date, 'now').mockReturnValue(Date.now() + 1_000);
    Object.assign(globalThis, {
      AudioContext: FakeContext,
      OfflineAudioContext: FakeDecoder,
      AudioBufferSourceNode: FakeSource,
      GainNode: FakeGain,
      fetch: async (uri: string) => ({ arrayBuffer: async () => uri }),
    });
  });
  afterEach(() => {
    cleanup();
    setSoundsOff(false);
    jest.restoreAllMocks();
  });

  it('twinkles on a tap, and pops in the character builder and the shop', async () => {
    show();
    await tap('Go');
    cleanup();
    for (mockPath of ['/avatar', '/shop']) {
      show();
      await tap('Go');
      cleanup();
    }
    expect(played.map(({ file }) => file)).toEqual(['twinkle', 'pop', 'pop']);
  });

  it('pops where a character is made on another page', async () => {
    expect(tapSounds.pop).toEqual({ dataSet: { taps: 'pop' } });
    show();
    await tap('Curly hair');
    expect(played.map(({ file }) => file)).toEqual(['pop']);
  });

  it('is softer at night', async () => {
    show();
    await tap('Go');
    cleanup();
    mockMode = 'night';
    show();
    await tap('Go');
    expect(played[1]!.volume).toBeLessThan(played[0]!.volume);
  });

  it('stays quiet on words, on what is off, on page turns and on taps with their own sound', async () => {
    show();
    for (const name of ['words', 'Later', 'Next page', 'Moo']) await tap(name);
    expect(played).toEqual([]);
  });

  it('stays quiet while a voice speaks', async () => {
    mockSpeaking = true;
    show();
    await tap('Go');
    expect(played).toEqual([]);
  });

  it('stays quiet when a voice starts right after the tap', async () => {
    show();
    const tapped = tap('Go');
    mockSpeaking = true;
    await tapped;
    expect(played).toEqual([]);
  });

  it('stays quiet with the music or the sounds turned off', async () => {
    mockMusic = false;
    show();
    await tap('Go');
    cleanup();
    mockMusic = true;
    setSoundsOff(true);
    show();
    await tap('Go');
    expect(played).toEqual([]);
  });
});
