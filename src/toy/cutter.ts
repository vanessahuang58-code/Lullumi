import type { Tensor, Tensor4D } from '@tensorflow/tfjs-core';

/** Where the cutter's files are on the site. They come from there and nowhere else. */
const files = `${process.env.EXPO_BASE_URL ?? ''}/toy-cutter`;

/** The cutter looks at a photo squeezed into a square this many pixels wide. */
export const cutterSide = 512;

/** The model's steps, as scripts/toy-cutter/convert.py writes them. */
interface Plan {
  readonly input: number;
  readonly output: number;
  readonly weights: Readonly<Record<string, { readonly shape: number[]; readonly from: number }>>;
  readonly steps: readonly Step[];
}
interface Step {
  readonly do:
    | 'CONV_2D'
    | 'DEPTHWISE_CONV_2D'
    | 'ADD'
    | 'MUL'
    | 'LOGISTIC'
    | 'CONCATENATION'
    | 'RESIZE_BILINEAR'
    | 'MEAN';
  readonly in: readonly number[];
  readonly out: number;
  readonly stride?: number;
  readonly act?: 'relu' | 'relu6' | null;
  readonly size?: [number, number];
}

/**
 * Finds a toy in a photo. `pixels` is the photo as red, green, blue and "colored
 * over by the child" for each pixel, from 0 to 1. Returns how surely each pixel
 * is the toy, from 0 to 1.
 */
export type Cutter = (pixels: Float32Array) => Promise<Float32Array>;

let loading: Promise<Cutter> | undefined;

/** Gets the cutter ready: about 7 MB, fetched the first time a family adds a toy. */
export function loadCutter(): Promise<Cutter> {
  loading ??= load().catch((error: unknown) => {
    // The next try starts over, in case only the connection failed.
    loading = undefined;
    throw error;
  });
  return loading;
}

async function load(): Promise<Cutter> {
  const [tf, wasm, plan, numbers] = await Promise.all([
    import('@tensorflow/tfjs-core'),
    import('@tensorflow/tfjs-backend-wasm'),
    fetchFile('steps.json').then((r) => r.json() as Promise<Plan>),
    fetchFile('weights.bin').then((r) => r.arrayBuffer()),
  ]);
  // Several threads need page settings the site doesn't have; one is quick enough.
  wasm.setThreadsCount(1);
  wasm.setWasmPaths(`${files}/`);
  if (!(await tf.setBackend('wasm'))) throw new Error('The toy cutter could not start');
  await tf.ready();

  const all = halfToFloat(new Uint16Array(numbers));
  const weights = new Map<number, Tensor>();
  const take = (id: number) => {
    const { shape, from } = plan.weights[id]!;
    const count = shape.reduce((n, side) => n * side, 1);
    return tf.tensor(all.subarray(from, from + count), shape);
  };
  for (const step of plan.steps) {
    if (step.do !== 'CONV_2D' && step.do !== 'DEPTHWISE_CONV_2D') continue;
    const [, filter, bias] = step.in as [number, number, number];
    weights.set(bias, take(bias));
    weights.set(
      filter,
      tf.tidy(() =>
        // From the model's [out, h, w, in], or [1, h, w, in] with one filter per channel.
        tf.transpose(take(filter), [1, 2, 3, 0]),
      ),
    );
  }

  return async (pixels) => {
    const result = tf.tidy(() => {
      const made = new Map<number, Tensor>(weights);
      made.set(plan.input, tf.tensor4d(pixels, [1, cutterSide, cutterSide, 4]));
      for (const step of plan.steps) {
        const [a, b, c] = step.in.map((id) => made.get(id)!) as [Tensor4D, Tensor4D, Tensor];
        made.set(step.out, run(step, a, b, c));
      }
      return made.get(plan.output)!;
    });
    const mask = (await result.data()) as Float32Array;
    result.dispose();
    return mask;
  };

  function run(step: Step, a: Tensor4D, b: Tensor4D, c: Tensor): Tensor {
    switch (step.do) {
      case 'CONV_2D':
        return tf.fused.conv2d({
          x: a,
          filter: b,
          strides: step.stride!,
          pad: 'same',
          bias: c,
          activation: step.act ?? 'linear',
        });
      case 'DEPTHWISE_CONV_2D':
        return tf.fused.depthwiseConv2d({
          x: a,
          filter: b,
          strides: step.stride!,
          pad: 'same',
          bias: c,
          activation: step.act ?? 'linear',
        });
      case 'ADD':
        return tf.add(a, b);
      case 'MUL':
        return tf.mul(a, b);
      case 'LOGISTIC':
        return tf.sigmoid(a);
      case 'CONCATENATION':
        return tf.concat([a, b], 3);
      case 'RESIZE_BILINEAR':
        return tf.image.resizeBilinear(a, step.size!, false, true);
      case 'MEAN':
        return tf.mean(a, [1, 2], true);
    }
  }
}

async function fetchFile(name: string): Promise<Response> {
  const response = await fetch(`${files}/${name}`);
  if (!response.ok) throw new Error(`Couldn't load the toy cutter's ${name}`);
  return response;
}

/** 16-bit floats, which halve the download, widened to the 32 bits the cutter works in. */
export function halfToFloat(halves: Uint16Array): Float32Array {
  const floats = new Float32Array(halves.length);
  for (let i = 0; i < halves.length; i++) {
    const h = halves[i]!;
    const sign = h & 0x8000 ? -1 : 1;
    const power = (h >> 10) & 0x1f;
    const part = h & 0x3ff;
    floats[i] =
      sign *
      (power === 0
        ? part * 2 ** -24
        : power === 31
          ? part
            ? NaN
            : Infinity
          : (1 + part / 1024) * 2 ** (power - 15));
  }
  return floats;
}
