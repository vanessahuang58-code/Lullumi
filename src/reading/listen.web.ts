/**
 * Hears a child read aloud, on the web, with the browser's own speech
 * recognition, and only where the browser can do it on the device itself
 * (`processLocally`), so a child's voice never leaves it. Where it can't, the
 * reader falls back to a grown-up's "We read it!" tap.
 */

import { soundsNow } from '@/ui/ownSound';

import {
  deafListener,
  type Deafness,
  type Hearing,
  type Listener,
  type ListenHandlers,
} from './listenTypes';

export type { Deafness, Hearing, Listener, ListenHandlers } from './listenTypes';

const options: HearingOptions = { langs: ['en-US'], processLocally: true };

interface HearingOptions {
  readonly langs: readonly string[];
  readonly processLocally: boolean;
}

/**
 * Whether this browser has on-device listening at all, without asking it
 * whether the English listener is downloaded. Cheap enough to check on any
 * page; `hearingSupport` gives the full answer when listening is about to start.
 */
export function mightHear(): boolean {
  return recognitionClass() !== undefined;
}

/** How long a child waits for the listener to download before the page goes on without it. */
const downloadMs = 45_000;
/** Some browsers never finish the download, nor say so. */
const patientMs = 5 * 60_000;

export async function hearingSupport(): Promise<Hearing> {
  const Recognition = recognitionClass();
  if (!Recognition) return 'unavailable';
  try {
    const status = await Recognition.available(options);
    if (status === 'available') return 'ready';
    if (status === 'downloadable' || status === 'downloading') return 'needs-download';
  } catch {
    // An old browser that has speech recognition but not on-device checks.
  }
  return 'unavailable';
}

/**
 * Fetches the browser's on-device English listener. Call it straight from a
 * tap: browsers only allow the download then. Resolves whether it is ready;
 * a download that takes too long counts as not ready, so the child isn't stuck.
 * `patient` gives it longer, for when nobody waits.
 */
export async function prepareHearing({ patient } = { patient: false }): Promise<boolean> {
  const Recognition = recognitionClass();
  if (!Recognition) return false;
  try {
    return await Promise.race([
      Recognition.install(options),
      new Promise<false>((resolve) =>
        setTimeout(() => resolve(false), patient ? patientMs : downloadMs),
      ),
    ]);
  } catch {
    return false;
  }
}

/**
 * Starts listening; the browser asks for the microphone the first time.
 * `onEnd` always comes later, never during this call.
 */
export function listen({ onStart, onHeard, onEnd }: ListenHandlers): Listener {
  const Recognition = recognitionClass();
  if (!Recognition) return deafListener(onEnd);
  soundsNow();
  const recognition = new Recognition();
  recognition.lang = 'en-US';
  recognition.processLocally = true;
  recognition.continuous = true;
  recognition.interimResults = true;
  let failed: Deafness | false = false;
  recognition.onstart = () => onStart?.();
  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) {
      transcript += `${event.results[i]![0]!.transcript} `;
    }
    onHeard(transcript.trim());
  };
  recognition.onerror = (event) => {
    // Silence is not a failure: the child just didn't read yet.
    if (event.error === 'no-speech' || event.error === 'aborted') return;
    const noMicrophone = event.error === 'not-allowed' || event.error === 'audio-capture';
    failed = noMicrophone ? 'blocked' : 'broken';
  };
  recognition.onend = () => onEnd(failed);
  try {
    recognition.start();
  } catch {
    return deafListener(onEnd);
  }
  return {
    stop: () => recognition.stop(),
    cancel: () => {
      recognition.onstart = null;
      recognition.onresult = null;
      recognition.onerror = null;
      recognition.onend = null;
      recognition.abort();
    },
  };
}

/** The parts of the Web Speech API this file uses, which TypeScript's DOM types lack. */
interface Recognition {
  lang: string;
  processLocally: boolean;
  continuous: boolean;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult:
    ((event: { readonly results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

interface RecognitionClass {
  new (): Recognition;
  available(options: HearingOptions): Promise<string>;
  install(options: HearingOptions): Promise<boolean>;
}

function recognitionClass(): RecognitionClass | undefined {
  const found = (globalThis as { SpeechRecognition?: RecognitionClass }).SpeechRecognition;
  // Only the unprefixed class can listen on the device; `webkitSpeechRecognition` sends audio away.
  return typeof found?.available === 'function' ? found : undefined;
}
