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
  it('cuts the silence around a name, and keeps the pause after a sentence', () => {
    const whole = stitch([
      { samples: sound(1000, 10, 5000), joined: false },
      { samples: sound(5000, 10, 5000), joined: true },
      { samples: sound(5000, 10, 9000), joined: true },
      { samples: sound(1000, 10, 9000), joined: false },
    ]);
    expect(whole).toEqual(
      Float32Array.from([
        ...sound(1000, 10, 2 * breath),
        ...sound(0, 10, 2 * breath),
        ...sound(0, 10, 9000 + 1000),
        ...sound(0, 10, 9000),
      ]),
    );
  });

  it('keeps a pause that was recorded as a clip of its own', () => {
    const whole = stitch([
      { samples: sound(0, 10, 0), joined: false },
      { samples: sound(7000, 0, 0), joined: true },
    ]);
    expect(whole.length).toBe(10 + 7000);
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
      { file: 'a1.mp3', joined: false },
      { file: 'names/0.json', key: 'emma', joined: true },
    ];
    const recording = await recordingOf(clips, '/n/', 1, new AbortController().signal);
    expect(recording.size).toBe(44 + 2 * (3 + 5));
  });
});
