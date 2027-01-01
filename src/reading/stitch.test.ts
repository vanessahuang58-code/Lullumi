import { afterEach, describe, expect, it, jest } from '@jest/globals';

import { recordingOf, stitch, wav } from './stitch';

/** `quiet` silent samples, then `loud` loud ones, then `after` silent ones. */
const sound = (quiet: number, loud: number, after: number) =>
  Float32Array.from([
    ...Array<number>(quiet).fill(0),
    ...Array<number>(loud).fill(0.5),
    ...Array<number>(after).fill(0),
  ]);
const breath = 480;

describe('stitch', () => {
  it('leaves only the pause a clip asks for between it and the one before', () => {
    const whole = stitch([
      { samples: sound(1000, 10, 5000), pause: 0 },
      { samples: sound(5000, 10, 5000), pause: 0.1 },
      { samples: sound(5000, 10, 9000), pause: 0 },
    ]);
    expect(whole).toEqual(
      Float32Array.from([
        ...sound(breath, 10, breath + 2400),
        ...sound(breath, 10, 2 * breath),
        ...sound(0, 10, breath),
      ]),
    );
  });
});

describe('wav', () => {
  it('is a header and two bytes a sample', () => {
    const file = wav(sound(0, 100, 0), 0.5);
    expect(file.type).toBe('audio/wav');
    expect(file.size).toBe(44 + 200);
  });
});

describe('recordingOf', () => {
  const originalFetch = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('takes one name out of a file of many', async () => {
    const files: Readonly<Record<string, object>> = {
      '/n/a1.mp3': { arrayBuffer: async () => new ArrayBuffer(3) },
      '/n/names/0.json': { json: async () => ({ emma: btoa('12345'), noah: btoa('1') }) },
    };
    globalThis.fetch = jest.fn(async (url: string) => ({
      ok: true,
      ...files[url],
    })) as unknown as typeof fetch;
    // Decodes each byte as one loud sample.
    globalThis.OfflineAudioContext = class {
      async decodeAudioData(bytes: ArrayBuffer) {
        return { getChannelData: () => sound(0, bytes.byteLength, 0) };
      }
    } as unknown as typeof OfflineAudioContext;
    const clips = [
      { file: 'a1.mp3', pause: 0 },
      { file: 'names/0.json', key: 'emma', pause: 0 },
    ];
    const recording = await recordingOf(clips, '/n/', 1, new AbortController().signal);
    expect(recording.size).toBe(44 + 2 * (3 + 5));
  });
});
