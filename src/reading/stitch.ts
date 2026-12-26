import type { Clip } from './recorded';

/** Joins recordings into one, so nothing has to load, and leave a gap, between them. */

/** Samples a second: what the recordings are made at. */
const sampleRate = 24_000;

/** Quieter than this counts as silence (about -42 dB). */
const silent = 0.008;

/** What stays of the silence on each side of a join inside a sentence. */
const breath = Math.round(0.02 * sampleRate);

/** A clip's sound, and whether it runs on from the one before, mid-sentence. */
export interface Piece {
  readonly samples: Float32Array;
  readonly joined: boolean;
}

/**
 * One sound of all the pieces. Around a join (the child's name, which was
 * recorded on its own) the silence is cut, so the sentence flows through it.
 */
export function stitch(pieces: readonly Piece[]): Float32Array {
  const parts = pieces.map(({ samples, joined }, at) => {
    const first = samples.findIndex((sample) => Math.abs(sample) > silent);
    // Only a pause, such as the one a full stop after the name was recorded as.
    if (first === -1) return samples;
    const last = samples.findLastIndex((sample) => Math.abs(sample) > silent);
    return samples.subarray(
      joined ? Math.max(0, first - breath) : 0,
      pieces[at + 1]?.joined ? last + 1 + breath : undefined,
    );
  });
  const whole = new Float32Array(parts.reduce((length, part) => length + part.length, 0));
  let at = 0;
  for (const part of parts) {
    whole.set(part, at);
    at += part.length;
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
      const { joined } = clip;
      const sound = await decoder.decodeAudioData(await bytesOf(clip, folder, signal));
      return { samples: sound.getChannelData(0), joined };
    }),
  );
  return wav(stitch(pieces), volume);
}

/** A clip's mp3: a file of its own, or one of the names in a shared file (see `Clip.key`). */
async function bytesOf(
  { file, key }: Clip,
  folder: string,
  signal: AbortSignal,
): Promise<ArrayBuffer> {
  const response = await fetch(`${folder}${file}`, { signal });
  if (!response.ok) throw new Error(`No recording ${file}`);
  if (key === undefined) return response.arrayBuffer();
  const mp3 = ((await response.json()) as Readonly<Record<string, string>>)[key];
  // Not the name itself, which could end up in an error report.
  if (mp3 === undefined) throw new Error(`A name is missing from ${file}`);
  return Uint8Array.from(atob(mp3), (byte) => byte.charCodeAt(0)).buffer;
}
