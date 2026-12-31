/**
 * Turns sound into what the name listener reads: how loud each of 80 pitch
 * bands is, every 10 ms, the way Kaldi does ("fbank"), which it was taught with.
 */

export const listenerRate = 16_000;
export const bands = 80;

const frameLength = 400;
const frameStep = 160;
const fftSize = 512;
const [lowest, highest] = [20, 7_600];

const mel = (hertz: number) => 1127 * Math.log(1 + hertz / 700);

const frameWindow = Float64Array.from(
  { length: frameLength },
  (_, i) => (0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (frameLength - 1))) ** 0.85,
);

/** For each band, how much of each step of the spectrum counts in it. */
const bandWeights = Array.from({ length: bands }, (_, band) => {
  const step = (mel(highest) - mel(lowest)) / (bands + 1);
  const left = mel(lowest) + band * step;
  return Float64Array.from({ length: fftSize / 2 }, (_, i) => {
    const at = (mel((i * listenerRate) / fftSize) - left) / step;
    return Math.max(0, at <= 1 ? at : 2 - at);
  });
});

/** The strength of each step of a frame's spectrum. */
function spectrum(frame: Float64Array): Float64Array {
  const re = new Float64Array(fftSize);
  const im = new Float64Array(fftSize);
  // Put in bit-reversed order, for the usual in-place fast Fourier transform.
  for (let i = 0, j = 0; i < fftSize; i++) {
    re[j] = frame[i] ?? 0;
    let bit = fftSize >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j |= bit;
  }
  for (let size = 2; size <= fftSize; size *= 2) {
    const half = size / 2;
    for (let k = 0; k < half; k++) {
      const [cos, sin] = [Math.cos((Math.PI * k) / half), -Math.sin((Math.PI * k) / half)];
      for (let a = k; a < fftSize; a += size) {
        const b = a + half;
        const x = re[b]! * cos - im[b]! * sin;
        const y = re[b]! * sin + im[b]! * cos;
        re[b] = re[a]! - x;
        im[b] = im[a]! - y;
        re[a]! += x;
        im[a]! += y;
      }
    }
  }
  return Float64Array.from({ length: fftSize / 2 }, (_, i) => re[i]! ** 2 + im[i]! ** 2);
}

/** One row of bands for each 10 ms of sound at `listenerRate`, with samples from -1 to 1. */
export function features(sound: Float32Array): Float32Array[] {
  const last = sound.length - 1;
  // Past an end, the sound is read back the other way.
  const at = (i: number) => sound[i < 0 ? -i - 1 : i > last ? 2 * last + 1 - i : i] ?? 0;
  return Array.from({ length: Math.round(sound.length / frameStep) }, (_, row) => {
    const start = row * frameStep + frameStep / 2 - frameLength / 2;
    const frame = Float64Array.from({ length: frameLength }, (_, i) => at(start + i));
    const middle = frame.reduce((sum, x) => sum + x, 0) / frameLength;
    for (let i = frameLength - 1; i >= 0; i--) {
      const before = frame[Math.max(0, i - 1)]! - middle;
      frame[i] = (frame[i]! - middle - 0.97 * before) * frameWindow[i]!;
    }
    const strengths = spectrum(frame);
    return Float32Array.from(bandWeights, (weights) => {
      let sum = 0;
      for (let i = 0; i < weights.length; i++) sum += weights[i]! * strengths[i]!;
      return Math.log(Math.max(sum, 1.1920929e-7));
    });
  });
}
