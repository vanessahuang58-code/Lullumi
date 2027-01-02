import { fetchOnce } from './fetchOnce';
import type { Clip } from './recorded';

/** Joins recordings into one, so nothing has to load, and leave a gap, between them. */

/** Samples a second: what the recordings are made at. */
const sampleRate = 24_000;

/** Quieter than this counts as silence (about -42 dB). */
const silent = 0.008;

/** What stays of the silence at each end of a clip, so no soft first or last sound is lost. */
const breath = Math.round(0.02 * sampleRate);

/** A clip's sound, and the seconds of silence before it. */
export interface Piece {
  readonly samples: Float32Array;
  readonly pause: number;
}

/**
 * One sound of all the pieces. The silence around each is cut, as mp3s add
 * some of their own, so only the pause it asks for comes before it.
 */
export function stitch(pieces: readonly Piece[]): Float32Array {
  const parts = pieces.map(({ samples, pause }) => {
    const first = samples.findIndex((sample) => Math.abs(sample) > silent);
    const last = samples.findLastIndex((sample) => Math.abs(sample) > silent);
    return {
      words:
        first === -1 ? samples : samples.subarray(Math.max(0, first - breath), last + 1 + breath),
      before: Math.round(pause * sampleRate),
    };
  });
  const whole = new Float32Array(
    parts.reduce((length, { words, before }) => length + before + words.length, 0),
  );
  let at = 0;
  for (const { words, before } of parts) {
    whole.set(words, at + before);
    at += before + words.length;
  }
  return whole;
}

/** The sound as a WAV file, `volume` times as loud. */
export function wav(samples: Float32Array, volume: number): Blob {
  const bytes = 2;
  const file = new DataView(new ArrayBuffer(44 + samples.length * bytes));
  const text = (at: number, words: string) =>
    [...words].forEach((letter, i) => file.setUint8(at + i, letter.charCodeAt(0)));
  text(0, 'RIFF');
  file.setUint32(4, 36 + samples.length * bytes, true);
  text(8, 'WAVEfmt ');
  file.setUint32(16, 16, true);
  file.setUint16(20, 1, true); // Plain samples, not compressed
  file.setUint16(22, 1, true); // One channel
  file.setUint32(24, sampleRate, true);
  file.setUint32(28, sampleRate * bytes, true);
  file.setUint16(32, bytes, true);
  file.setUint16(34, 8 * bytes, true);
  text(36, 'data');
  file.setUint32(40, samples.length * bytes, true);
  samples.forEach((sample, i) => {
    const loud = Math.max(-1, Math.min(1, sample * volume));
    file.setInt16(44 + i * bytes, Math.round(loud * 32_767), true);
  });
  return new Blob([file.buffer], { type: 'audio/wav' });
}

/**
 * One recording of all the clips, `volume` times as loud. The volume goes into
 * the sound itself because iPhones ignore the volume a page asks for.
 */
export async function recordingOf(
  clips: readonly Clip[],
  folder: string,
  volume: number,
  signal: AbortSignal,
): Promise<Blob> {
  const decoder = new OfflineAudioContext(1, 1, sampleRate);
  const pieces = await Promise.all(
    clips.map(async (clip) => {
      const sound = await decoder.decodeAudioData(await bytesOf(clip, folder, signal));
      return { samples: sound.getChannelData(0), pause: clip.pause };
    }),
  );
  return wav(stitch(pieces), volume);
}

/** How long a file of names may take: longer than a page waits, so a later page can say the name. */
const namesMs = 60_000;

/** The names' recordings in a shared file, each an mp3 in base64. */
export async function namesIn(url: string): Promise<Readonly<Record<string, string>>> {
  return (await fetchOnce(url, namesMs)) as Readonly<Record<string, string>>;
}

/** A clip's mp3: a file of its own, or one of the names in a shared file (see `Clip.key`). */
async function bytesOf(
  { file, key }: Clip,
  folder: string,
  signal: AbortSignal,
): Promise<ArrayBuffer> {
  if (key === undefined) {
    const response = await fetch(/^(https?:|\/)/.test(file) ? file : folder + file, { signal });
    if (!response.ok) throw new Error(`No recording ${file}`);
    return response.arrayBuffer();
  }
  const mp3 = (await namesIn(`${folder}${file}`))[key];
  // Not the name itself, which could end up in an error report.
  if (mp3 === undefined) throw new Error(`A name is missing from ${file}`);
  return Uint8Array.from(atob(mp3), (byte) => byte.charCodeAt(0)).buffer;
}
