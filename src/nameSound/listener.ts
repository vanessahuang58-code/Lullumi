import { bands, features } from './features';

/** The parts of onnxruntime-web used here. */
export interface Tensor {
  readonly data: Float32Array | BigInt64Array;
  readonly dims: readonly number[];
}
export interface Session {
  readonly inputNames: readonly string[];
  run(feeds: Record<string, Tensor>): Promise<Record<string, Tensor>>;
}
export interface Runtime {
  readonly Tensor: new (
    type: 'float32' | 'int64',
    data: Float32Array | BigInt64Array,
    dims: readonly number[],
  ) => Tensor;
}

/** The three parts of the listener, and what each of its sounds is called. */
export interface ListenerModel {
  readonly encoder: Session;
  readonly decoder: Session;
  readonly joiner: Session;
  readonly tokens: readonly string[];
}

/** How many rows of features each step reads, and how many of them are new. */
const chunkRows = 45;
const chunkStep = 32;

/** For each of the encoder's layers: how much it looks back, and how wide it is. */
const layers = [
  [64, 1],
  [32, 1],
  [16, 1],
  [8, 2],
  [16, 1],
  [32, 1],
] as const;

/** What the encoder remembers from one step to the next: nothing at first. */
function emptyMemory({ Tensor }: Runtime): Record<string, Tensor> {
  const zeros = (...dims: number[]) =>
    new Tensor('float32', new Float32Array(dims.reduce((a, b) => a * b)), dims);
  const memory: Record<string, Tensor> = {
    embed_states: zeros(1, 128, 3, 19),
    processed_lens: new Tensor('int64', new BigInt64Array(1), [1]),
  };
  layers.forEach(([back, wide], i) => {
    memory[`cached_key_${i}`] = zeros(back, 1, 128 * wide);
    memory[`cached_nonlin_attn_${i}`] = zeros(1, 1, back, 96);
    memory[`cached_val1_${i}`] = zeros(back, 1, 48 * wide);
    memory[`cached_val2_${i}`] = zeros(back, 1, 48 * wide);
    memory[`cached_conv1_${i}`] = zeros(1, 128, 7);
    memory[`cached_conv2_${i}`] = zeros(1, 128, 7);
  });
  return memory;
}

/**
 * The speech sounds heard in a recording at `listenerRate`, as ARPAbet
 * without stress: Mia is M IY AH. The listener also knows Mandarin; only its
 * English sounds are used, since those are what the names are matched by.
 */
export async function soundsIn(
  sound: Float32Array,
  { encoder, decoder, joiner, tokens }: ListenerModel,
  runtime: Runtime,
): Promise<string[]> {
  const { Tensor } = runtime;
  // Quiet around it, so the first and last sounds are heard whole.
  const padded = new Float32Array(sound.length + 16_000);
  padded.set(sound, 4_800);
  const rows = features(padded);
  const usable = tokens.map((token, i) => i === 0 || /^[A-Z]+[012]?$/.test(token));

  const decode = async (last: readonly number[]) => {
    const y = new Tensor('int64', BigInt64Array.from(last.slice(-2), BigInt), [1, 2]);
    return (await decoder.run({ y })).decoder_out!;
  };
  let memory = emptyMemory(runtime);
  const heard = [0, 0];
  let context = await decode(heard);
  for (let from = 0; from + chunkRows <= rows.length; from += chunkStep) {
    const x = new Float32Array(chunkRows * bands);
    for (let i = 0; i < chunkRows; i++) x.set(rows[from + i]!, i * bands);
    const out = await encoder.run({
      x: new Tensor('float32', x, [1, chunkRows, bands]),
      ...memory,
    });
    memory = Object.fromEntries(Object.keys(memory).map((name) => [name, out[`new_${name}`]!]));
    const { data, dims } = out.encoder_out!;
    const size = dims[2]!;
    for (let t = 0; t < dims[1]!; t++) {
      const frame = (data as Float32Array).slice(t * size, (t + 1) * size);
      const { logit } = await joiner.run({
        encoder_out: new Tensor('float32', frame, [1, size]),
        decoder_out: context,
      });
      let best = 0;
      usable.forEach((use, i) => {
        if (use && logit!.data[i]! > logit!.data[best]!) best = i;
      });
      if (best === 0) continue;
      heard.push(best);
      context = await decode(heard);
    }
  }
  return heard.slice(2).map((i) => tokens[i]!.replace(/\d$/, ''));
}
