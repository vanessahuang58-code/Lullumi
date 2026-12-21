/**
 * The outline finder: TEED, a small free model (MIT license, Xavier Soria
 * Poma, github.com/xavysp/TEED) trained on photos and the outlines people drew
 * on them. Given a picture, it says how strongly each pixel is an outline
 * a person would draw: the edges of the children, faces, animals and things,
 * rather than every brush stroke. Runs in plain TypeScript, with no download
 * and no server: about a second for a picture 512 pixels across.
 *
 * Its trained numbers come from `outlineWeights.ts`, read in the order the
 * layers are listed in `layers` below.
 */
import { outlineWeights } from './outlineWeights';

/** A stack of same-sized images, one per channel, row after row. */
interface Channels {
  readonly count: number;
  readonly height: number;
  readonly width: number;
  readonly values: Float32Array;
}

/** One layer's trained numbers: a weight for each output, input and spot of its square, and a bias. */
interface Layer {
  readonly weight: Float32Array;
  readonly bias: Float32Array;
  readonly size: number;
}

/** Each layer's channels out, channels in (per group) and square size, in stored order. */
const layers = {
  block1a: [16, 3, 3],
  block1b: [16, 16, 3],
  block2a: [32, 16, 3],
  block2b: [32, 32, 3],
  denseA: [48, 32, 3],
  denseB: [48, 48, 3],
  side1: [32, 16, 1],
  preDense3: [48, 32, 1],
  up1Squeeze: [1, 16, 1],
  up1Grow: [1, 1, 2],
  up2Squeeze: [1, 32, 1],
  up2Grow: [1, 1, 2],
  up3Squeeze: [16, 48, 1],
  up3Grow: [16, 16, 4],
  up3Squeeze2: [1, 16, 1],
  up3Grow2: [1, 1, 4],
  fuseA: [24, 1, 3],
  fuseB: [24, 1, 3],
} as const;

type Layers = { readonly [name in keyof typeof layers]: Layer };

/** The color the model was trained to treat as zero, per channel: blue, green, red. */
const trainedMean = [103.939, 116.779, 123.68] as const;

let model: Layers | undefined;

/** The trained numbers, unpacked once. */
function trained(): Layers {
  if (model) return model;
  const numbers = halfFloats(outlineWeights);
  let at = 0;
  const take = (count: number) => numbers.subarray(at, (at += count));
  const unpacked: Partial<Record<keyof typeof layers, Layer>> = {};
  for (const [name, [out, inputs, size]] of Object.entries(layers)) {
    const weight = take(out * inputs * size * size);
    unpacked[name as keyof typeof layers] = { weight, bias: take(out), size };
  }
  if (at !== numbers.length) throw new Error('The outline finder’s numbers don’t fit its layers');
  return (model = unpacked as Layers);
}

/** Decodes base64 16-bit floats (little-endian) into 32-bit ones. */
function halfFloats(base64: string): Float32Array {
  const bytes = Uint8Array.from(atob(base64), (char) => char.charCodeAt(0));
  const out = new Float32Array(bytes.length / 2);
  for (let i = 0; i < out.length; i++) {
    const half = bytes[2 * i]! | (bytes[2 * i + 1]! << 8);
    const sign = half & 0x8000 ? -1 : 1;
    const exponent = (half >> 10) & 0x1f;
    const fraction = half & 0x3ff;
    out[i] =
      exponent === 0
        ? sign * 2 ** -14 * (fraction / 1024)
        : sign * 2 ** (exponent - 15) * (1 + fraction / 1024);
  }
  return out;
}

/**
 * How strongly each pixel is an outline, from 0 to 1, for an RGBA picture
 * `width` × `height`; both must be multiples of 8.
 */
export function outlineStrength(
  rgba: ArrayLike<number>,
  width: number,
  height: number,
): Float32Array {
  if (width % 8 || height % 8) throw new Error('The outline finder needs sizes in blocks of 8');
  if (rgba.length < width * height * 4)
    throw new Error('The picture is smaller than its size says');
  const net = trained();
  const pixels = width * height;
  const input = new Float32Array(3 * pixels);
  for (let i = 0; i < pixels; i++) {
    // Blue, green, red: the order the model was trained in.
    for (let c = 0; c < 3; c++) input[c * pixels + i] = rgba[i * 4 + 2 - c]! - trainedMean[c]!;
  }
  const x: Channels = { count: 3, height, width, values: input };

  const block1 = smish(conv(smish(conv(x, net.block1a, 2, 1)), net.block1b, 1, 1));
  const block2 = conv(smish(conv(block1, net.block2a, 1, 1)), net.block2b, 1, 1);
  const block2Down = maxPool(block2);
  const side1 = conv(block1, net.side1, 2, 0);
  const denseIn = smish(add(block2Down, side1));
  const fresh = conv(smish(conv(denseIn, net.denseA, 1, 2)), net.denseB, 1, 0);
  const block3 = scale(add(fresh, conv(block2Down, net.preDense3, 1, 0)), 0.5);

  const out1 = grow(smish(conv(block1, net.up1Squeeze, 1, 0)), net.up1Grow, 0);
  const out2 = grow(smish(conv(block2, net.up2Squeeze, 1, 0)), net.up2Grow, 0);
  const half = grow(smish(conv(block3, net.up3Squeeze, 1, 0)), net.up3Grow, 1);
  const out3 = grow(smish(conv(half, net.up3Squeeze2, 1, 0)), net.up3Grow2, 1);

  // Fuses the three views, from fine detail to whole shapes, as TEED does: two passes, each
  // channel's results added up, then the same gentle switch before the final 0–1 squeeze.
  const views = stack([out1, out2, out3]);
  const fusedA = conv(smish(views), net.fuseA, 1, 1, 3);
  const fusedB = conv(smish(fusedA), net.fuseB, 1, 1, 24);
  const strength = new Float32Array(pixels);
  for (let c = 0; c < 24; c++) {
    for (let i = 0; i < pixels; i++) {
      strength[i]! += fusedA.values[c * pixels + i]! + fusedB.values[c * pixels + i]!;
    }
  }
  for (let i = 0; i < pixels; i++) strength[i] = 1 / (1 + Math.exp(-smishValue(strength[i]!)));
  return strength;
}

/** A convolution: each output pixel weighs the square of input pixels around it. */
function conv(x: Channels, layer: Layer, stride: number, pad: number, groups = 1): Channels {
  const { size, weight, bias } = layer;
  const count = bias.length;
  const height = Math.floor((x.height + 2 * pad - size) / stride) + 1;
  const width = Math.floor((x.width + 2 * pad - size) / stride) + 1;
  // A copy with a border of zeros, so no step needs to check the picture's edges.
  const padded = withBorder(x, pad);
  const paddedWidth = x.width + 2 * pad;
  const plane = (x.height + 2 * pad) * paddedWidth;
  if (size === 3 && stride === 1 && groups === 1 && count % 4 === 0 && width % 2 === 0) {
    return {
      count,
      height,
      width,
      values: conv3x3(padded, x.count, layer, { count, height, width, paddedWidth, plane }),
    };
  }
  const values = new Float32Array(count * height * width);
  const inputsPerGroup = x.count / groups;
  const outputsPerGroup = count / groups;
  const sum = new Float64Array(width);
  for (let o = 0; o < count; o++) {
    const firstInput = Math.floor(o / outputsPerGroup) * inputsPerGroup;
    for (let y = 0; y < height; y++) {
      sum.fill(bias[o]!);
      for (let i = 0; i < inputsPerGroup; i++) {
        for (let ky = 0; ky < size; ky++) {
          const row = (firstInput + i) * plane + (y * stride + ky) * paddedWidth;
          for (let kx = 0; kx < size; kx++) {
            const w = weight[((o * inputsPerGroup + i) * size + ky) * size + kx]!;
            for (let ox = 0, at = row + kx; ox < width; ox++, at += stride) {
              sum[ox]! += w * padded[at]!;
            }
          }
        }
      }
      values.set(sum, (o * height + y) * width);
    }
  }
  return { count, height, width, values };
}

/**
 * The same convolution for the model's heaviest layers (3×3, every pixel),
 * written for speed: four outputs at two neighboring pixels at once, kept in
 * local variables, so each weight and input pixel is read once for all eight.
 */
function conv3x3(
  padded: Float32Array,
  inputs: number,
  { weight, bias }: Layer,
  shape: { count: number; height: number; width: number; paddedWidth: number; plane: number },
): Float32Array {
  const { count, height, width, paddedWidth, plane } = shape;
  const values = new Float32Array(count * height * width);
  // Weights reordered so each group of four outputs reads them in a row.
  const packed = new Float32Array(weight.length);
  for (let o = 0; o < count; o++) {
    for (let k = 0; k < inputs * 9; k++) {
      packed[(((o >> 2) * inputs * 9 + k) << 2) + (o & 3)] = weight[o * inputs * 9 + k]!;
    }
  }
  const outPlane = height * width;
  for (let group = 0; group < count; group += 4) {
    const firstWeight = group * inputs * 9;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x += 2) {
        // a… at pixel x, b… at pixel x + 1, for outputs group … group + 3.
        let a0 = bias[group]!;
        let a1 = bias[group + 1]!;
        let a2 = bias[group + 2]!;
        let a3 = bias[group + 3]!;
        let b0 = a0;
        let b1 = a1;
        let b2 = a2;
        let b3 = a3;
        let w = firstWeight;
        for (let i = 0; i < inputs; i++) {
          for (let ky = 0; ky < 3; ky++) {
            const at = i * plane + (y + ky) * paddedWidth + x;
            const p0 = padded[at]!;
            const p1 = padded[at + 1]!;
            const p2 = padded[at + 2]!;
            const p3 = padded[at + 3]!;
            for (let kx = 0; kx < 3; kx++, w += 4) {
              const left = kx === 0 ? p0 : kx === 1 ? p1 : p2;
              const right = kx === 0 ? p1 : kx === 1 ? p2 : p3;
              const w0 = packed[w]!;
              const w1 = packed[w + 1]!;
              const w2 = packed[w + 2]!;
              const w3 = packed[w + 3]!;
              a0 += w0 * left;
              a1 += w1 * left;
              a2 += w2 * left;
              a3 += w3 * left;
              b0 += w0 * right;
              b1 += w1 * right;
              b2 += w2 * right;
              b3 += w3 * right;
            }
          }
        }
        const at = group * outPlane + y * width + x;
        values[at] = a0;
        values[at + 1] = b0;
        values[at + outPlane] = a1;
        values[at + outPlane + 1] = b1;
        values[at + 2 * outPlane] = a2;
        values[at + 2 * outPlane + 1] = b2;
        values[at + 3 * outPlane] = a3;
        values[at + 3 * outPlane + 1] = b3;
      }
    }
  }
  return values;
}

/** The channels with a border `pad` pixels wide of zeros all round. */
function withBorder(x: Channels, pad: number): Float32Array {
  if (pad === 0) return x.values;
  const width = x.width + 2 * pad;
  const plane = (x.height + 2 * pad) * width;
  const out = new Float32Array(x.count * plane);
  for (let c = 0; c < x.count; c++) {
    for (let y = 0; y < x.height; y++) {
      const from = (c * x.height + y) * x.width;
      out.set(x.values.subarray(from, from + x.width), c * plane + (y + pad) * width + pad);
    }
  }
  return out;
}

/** A transposed convolution that doubles the size: each input pixel spreads over a square. */
function grow(x: Channels, layer: Layer, pad: number): Channels {
  const { size, weight, bias } = layer;
  const count = bias.length;
  const height = (x.height - 1) * 2 - 2 * pad + size;
  const width = (x.width - 1) * 2 - 2 * pad + size;
  const values = new Float32Array(count * height * width);
  const plane = x.height * x.width;
  for (let o = 0; o < count; o++) {
    const out = values.subarray(o * height * width, (o + 1) * height * width);
    out.fill(bias[o]!);
    for (let i = 0; i < x.count; i++) {
      const input = x.values.subarray(i * plane, (i + 1) * plane);
      for (let ky = 0; ky < size; ky++) {
        for (let kx = 0; kx < size; kx++) {
          // Stored inputs first: weight[input][output][ky][kx].
          const w = weight[((i * count + o) * size + ky) * size + kx]!;
          for (let y = 0; y < x.height; y++) {
            const outY = y * 2 - pad + ky;
            if (outY < 0 || outY >= height) continue;
            for (let ix = 0; ix < x.width; ix++) {
              const outX = ix * 2 - pad + kx;
              if (outX < 0 || outX >= width) continue;
              out[outY * width + outX]! += w * input[y * x.width + ix]!;
            }
          }
        }
      }
    }
  }
  return { count, height, width, values };
}

/** Keeps the largest of each 3×3 square, stepping 2: half the size. */
function maxPool(x: Channels): Channels {
  const height = Math.floor((x.height - 1) / 2) + 1;
  const width = Math.floor((x.width - 1) / 2) + 1;
  const values = new Float32Array(x.count * height * width);
  for (let c = 0; c < x.count; c++) {
    const plane = c * x.height * x.width;
    for (let y = 0; y < height; y++) {
      for (let ox = 0; ox < width; ox++) {
        let most = -Infinity;
        for (let dy = -1; dy <= 1; dy++) {
          const inY = 2 * y + dy;
          if (inY < 0 || inY >= x.height) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const inX = 2 * ox + dx;
            if (inX < 0 || inX >= x.width) continue;
            most = Math.max(most, x.values[plane + inY * x.width + inX]!);
          }
        }
        values[(c * height + y) * width + ox] = most;
      }
    }
  }
  return { ...x, height, width, values };
}

/** Smish, the model's gentle switch: x · tanh(ln(1 + sigmoid(x))). */
function smishExact(v: number): number {
  return v * Math.tanh(Math.log(1 + 1 / (1 + Math.exp(-v))));
}

/** Smish looked up in a table (millions of pixels each pass), exact past its ends. */
const smishSteps = 64;
const smishReach = 16;
const smishTable = Float32Array.from({ length: 2 * smishReach * smishSteps + 2 }, (_, i) =>
  smishExact(i / smishSteps - smishReach),
);

function smishValue(v: number): number {
  const at = (v + smishReach) * smishSteps;
  if (!(at >= 0 && at < smishTable.length - 1)) return smishExact(v);
  const i = Math.floor(at);
  return smishTable[i]! + (at - i) * (smishTable[i + 1]! - smishTable[i]!);
}

function smish(x: Channels): Channels {
  return { ...x, values: x.values.map(smishValue) };
}

function add(a: Channels, b: Channels): Channels {
  return { ...a, values: a.values.map((v, i) => v + b.values[i]!) };
}

function scale(x: Channels, by: number): Channels {
  return { ...x, values: x.values.map((v) => v * by) };
}

function stack(parts: readonly Channels[]): Channels {
  const values = new Float32Array(parts.reduce((sum, part) => sum + part.values.length, 0));
  let at = 0;
  for (const part of parts) {
    values.set(part.values, at);
    at += part.values.length;
  }
  return { ...parts[0]!, count: parts.reduce((sum, part) => sum + part.count, 0), values };
}
