import { Endpoint } from '@data-client/endpoint';
import Constants from 'expo-constants';

import { soundsNow } from '@/ui/ownSound';

import { closestNames } from './alike';
import { listenerRate } from './features';
import { soundsIn, type ListenerModel, type Runtime, type Session } from './listener';

/**
 * Hears a grown-up say a name, on this device: the listener is a small file
 * that comes with the site, and the recording never leaves the page's memory.
 */

const base = () => Constants.expoConfig?.experiments?.baseUrl ?? '';

/** How long a name may take to say. */
const listenMs = 2_600;

/** Whether this browser can record at all. */
export const canHearNames = (): boolean =>
  typeof navigator !== 'undefined' &&
  navigator.mediaDevices?.getUserMedia !== undefined &&
  typeof MediaRecorder !== 'undefined';

/** The runtime onnxruntime-web's script leaves on the page. */
interface PageRuntime extends Runtime {
  readonly env: { readonly wasm: { wasmPaths: { mjs: string; wasm: string }; numThreads: number } };
  readonly InferenceSession: { create(url: string): Promise<Session> };
}

function runtimeScript(folder: string): Promise<PageRuntime> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = `${folder}ort.wasm.min.js`;
    script.onload = () => resolve((globalThis as unknown as { ort: PageRuntime }).ort);
    script.onerror = () => {
      script.remove();
      reject(new Error('The name listener did not load'));
    };
    document.head.append(script);
  });
}

interface Listening {
  readonly runtime: Runtime;
  readonly model: ListenerModel;
  /** Each recorded name's speech sounds. */
  readonly recorded: Readonly<Record<string, string>>;
}

/** Everything needed to hear a name: about 10 MB, fetched only once a grown-up opens the box. */
export const getNameListener = new Endpoint(
  async (): Promise<Listening> => {
    const folder = `${base()}/name-listener/`;
    const get = async (path: string) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Missing ${path}`);
      return response;
    };
    const [runtime, tokens, recorded] = await Promise.all([
      runtimeScript(folder),
      get(`${folder}tokens.txt`).then((response) => response.text()),
      get(`${base()}/narration/name-sounds.json`).then((response) => response.json()),
    ]);
    const file = (name: string) => new URL(folder + name, location.href).href;
    runtime.env.wasm.wasmPaths = { mjs: file('ort-wasm.js'), wasm: file('ort-wasm.wasm') };
    // More threads need headers the site doesn't send.
    runtime.env.wasm.numThreads = 1;
    const [encoder, decoder, joiner] = await Promise.all(
      ['encoder', 'decoder', 'joiner'].map((part) =>
        runtime.InferenceSession.create(`${folder}${part}.onnx`),
      ),
    );
    return {
      runtime,
      recorded: recorded as Listening['recorded'],
      model: {
        encoder: encoder!,
        decoder: decoder!,
        joiner: joiner!,
        tokens: tokens
          .trim()
          .split('\n')
          .map((line) => line.split(' ')[0]!),
      },
    };
  },
  { name: 'getNameListener', dataExpiryLength: Infinity },
);

/** The microphone was refused, or there is none. */
export class NoMicrophone extends Error {}

/** Records until `signal` stops it, or a name's time is up. The microphone is off again after. */
export async function recordName(signal: AbortSignal, onStart: () => void): Promise<Blob> {
  soundsNow();
  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    throw new NoMicrophone();
  }
  try {
    const recorder = new MediaRecorder(stream);
    const heard: Blob[] = [];
    recorder.ondataavailable = ({ data }) => heard.push(data);
    const stopped = new Promise<void>((resolve, reject) => {
      recorder.onstop = () => resolve();
      recorder.onerror = () => reject(new Error('Recording failed'));
    });
    const stop = () => recorder.state !== 'inactive' && recorder.stop();
    recorder.start();
    onStart();
    const timer = setTimeout(stop, listenMs);
    if (signal.aborted) stop();
    signal.addEventListener('abort', stop, { once: true });
    await stopped;
    clearTimeout(timer);
    return new Blob(heard, { type: recorder.mimeType });
  } finally {
    stream.getTracks().forEach((track) => track.stop());
  }
}

/** The recorded names that sound most like the one said, best first; none if nothing was heard. */
export async function namesLike(
  recording: Blob,
  typed: string,
  { runtime, model, recorded }: Listening,
  count: number,
): Promise<string[]> {
  if (recording.size === 0) return [];
  const context = new OfflineAudioContext(1, 1, listenerRate);
  // Decoding also turns it into the listener's rate.
  const audio = await context.decodeAudioData(await recording.arrayBuffer());
  const heard = await soundsIn(spokenPart(audio.getChannelData(0)), model, runtime);
  return heard.length === 0 ? [] : closestNames(heard, typed, recorded, count);
}

/** The recording without the quiet, or the button's click, before and after the name. */
function spokenPart(sound: Float32Array): Float32Array {
  const step = listenerRate / 50;
  const loudness = Array.from({ length: Math.floor(sound.length / step) }, (_, i) =>
    Math.sqrt(sound.subarray(i * step, (i + 1) * step).reduce((sum, x) => sum + x * x, 0) / step),
  );
  const loud = Math.max(...loudness) * 0.08;
  const first = loudness.findIndex((x) => x > loud);
  const last = loudness.findLastIndex((x) => x > loud);
  const room = 8;
  return sound.slice(Math.max(0, first - room) * step, (last + 1 + room) * step);
}
