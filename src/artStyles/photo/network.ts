/** One step of the picture network, as scripts/art-match/photo-match/train.py writes it. */
export interface Step {
  readonly in: number;
  readonly out: number;
  readonly size: number;
  readonly stride: number;
  /** Each channel is filtered on its own. */
  readonly each: boolean;
  /** int8 weights, a scale for each output and an offset for each output, in base64. */
  readonly weights: string;
  readonly scale: string;
  readonly offset: string;
  /** Results are kept between 0 and 6. */
  readonly cap?: boolean;
  /** Remember this step's input, which a later `add` step adds to its result. */
  readonly keep?: boolean;
  readonly add?: boolean;
  /** Sum up this step's result: the mean and spread of every channel. */
  readonly read?: boolean;
}

function bytes(packed: string): ArrayBuffer {
  const text = atob(packed);
  const out = new Uint8Array(text.length);
  for (let i = 0; i < text.length; i++) out[i] = text.charCodeAt(i);
  return out.buffer;
}

export const floats = (packed: string) => new Float32Array(bytes(packed));
export const int8s = (packed: string) => new Int8Array(bytes(packed));

/** Values for `channels` square layers of `side` x `side`, one layer after another. */
interface Layers {
  readonly values: Float32Array;
  readonly channels: number;
  readonly side: number;
}

function runStep(step: Step, { values, side }: Layers): Layers {
  const { size, stride, each } = step;
  const weights = int8s(step.weights);
  const scale = floats(step.scale);
  const offset = floats(step.offset);
  const pad = (size - 1) / 2;
  const outSide = Math.ceil(side / stride);
  const area = side * side;
  const outArea = outSide * outSide;
  const out = new Float32Array(step.out * outArea);
  const inputs = each ? 1 : step.in;
  let w = 0;
  for (let o = 0; o < step.out; o++) {
    const to = o * outArea;
    const s = scale[o]!;
    out.fill(offset[o]!, to, to + outArea);
    for (let i = 0; i < inputs; i++) {
      const from = (each ? o : i) * area;
      for (let ky = 0; ky < size; ky++) {
        for (let kx = 0; kx < size; kx++, w++) {
          const weight = weights[w]! * s;
          if (weight === 0) continue;
          // Only the places where this weight falls inside the picture; outside it is zero.
          const dx = kx - pad;
          const dy = ky - pad;
          const x0 = Math.max(0, Math.ceil(-dx / stride));
          const x1 = Math.min(outSide, Math.floor((side - 1 - dx) / stride) + 1);
          const y0 = Math.max(0, Math.ceil(-dy / stride));
          const y1 = Math.min(outSide, Math.floor((side - 1 - dy) / stride) + 1);
          for (let y = y0; y < y1; y++) {
            let a = from + (y * stride + dy) * side + x0 * stride + dx;
            const end = to + y * outSide + x1;
            for (let b = to + y * outSide + x0; b < end; b++, a += stride) {
              out[b]! += weight * values[a]!;
            }
          }
        }
      }
    }
  }
  if (step.cap) {
    for (let i = 0; i < out.length; i++) out[i] = Math.min(6, Math.max(0, out[i]!));
  }
  return { values: out, channels: step.out, side: outSide };
}

/** Every channel's mean, then every channel's spread, on a scale where big values count less. */
function sumUp({ values, channels, side }: Layers): number[] {
  const area = side * side;
  const means: number[] = [];
  const spreads: number[] = [];
  for (let c = 0; c < channels; c++) {
    let sum = 0;
    let squares = 0;
    for (let i = c * area; i < (c + 1) * area; i++) {
      sum += values[i]!;
      squares += values[i]! ** 2;
    }
    const mean = sum / area;
    means.push(mean);
    spreads.push(Math.sqrt(Math.max(0, squares / area - mean * mean)));
  }
  return [...means, ...spreads].map((v) => Math.sign(v) * Math.log1p(Math.abs(v)));
}

/**
 * Runs the network on a square picture and returns what it saw. It pauses between steps, so a
 * phone's screen keeps moving meanwhile.
 */
export async function see(
  steps: readonly Step[],
  picture: Float32Array,
  side: number,
): Promise<readonly number[]> {
  let now: Layers = { values: picture, channels: 3, side };
  let kept = now;
  const seen: number[] = [];
  for (const step of steps) {
    if (step.keep) kept = now;
    now = runStep(step, now);
    if (step.add) {
      for (let i = 0; i < now.values.length; i++) now.values[i]! += kept.values[i]!;
    }
    if (step.read) seen.push(...sumUp(now));
    await new Promise((next) => setTimeout(next, 0));
  }
  return seen;
}

/** `seen` times a table with a row for each of its numbers, plus the offset. */
export function through(seen: readonly number[], table: Float32Array, offset: Float32Array) {
  const out = Array.from(offset);
  seen.forEach((v, row) => {
    for (let c = 0; c < out.length; c++) out[c]! += v * table[row * out.length + c]!;
  });
  return out;
}
