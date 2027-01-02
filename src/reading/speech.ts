import { Asset } from 'expo-asset';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';

import type { Language } from '@/language/language';
import { soundsNow } from '@/ui/ownSound';

import type { Part } from './recorded';
import {
  clipsPlaying,
  hasRecordings,
  loadMs,
  partsOf,
  playClips,
  prepareNarration,
  stopClips,
} from './recordedVoice';
import { tokens } from './words';

export { narrateAs } from './recordedVoice';

/**
 * Says words out loud: with Lullumi's recorded storyteller when the words
 * were recorded (see `recorded.ts`), else with the device's own voice. Both
 * are free, and nothing leaves the device: in a browser, only a voice that
 * works on the device itself speaks, and without one the words stay quiet for
 * as long as they take to read. `slow` says them more slowly,
 * for a word a child is learning. The recordings are in English, so words in
 * another `language` use the device's voice for it.
 * Returns how to stop these words, which leaves any said after them alone.
 */
export function say(
  text: string,
  {
    slow = false,
    language = 'en',
    recorded = text,
    sound,
    deviceOnly = language !== 'en',
    onDone,
  }: SayOptions = {},
): () => void {
  soundsNow();
  hush();
  const turn = ++sayings;
  const stop = () => {
    if (turn === sayings) hush();
  };
  const ownSound = hasRecordings ? sound : undefined;
  const pending = deviceOnly || ownSound !== undefined ? undefined : prepareNarration(recorded);
  const ends = onDone && endOnce(onDone, sayingMs(text, slow, language));
  if (pending) ends?.wait(loadMs);
  const speak = () => {
    // Without a recording, the device says the words, not the name they are recorded under.
    const parts: readonly Part[] = deviceOnly
      ? [{ words: text }]
      : ownSound !== undefined
        ? [{ words: text, clips: [{ file: Asset.fromModule(ownSound).uri, pause: 0 }] }]
        : partsOf(recorded).map((part) => (recorded === text ? part : { ...part, words: text }));
    const sayFrom = (at: number) => {
      // Other words, or a hush, came while the recordings loaded or the last part was said.
      if (turn !== sayings) return;
      const part = parts[at];
      if (part === undefined) return ends?.onDone();
      const next = () => sayFrom(at + 1);
      const speakAs = (voice: DeviceVoice) => {
        if (turn !== sayings) return;
        if (voice === 'none') {
          setTimeout(next, readingMs(part.words, slow, language));
          return;
        }
        Speech.speak(part.words, {
          language: voiceCodes[language],
          voice: voice.id,
          rate: slow ? 0.5 : 0.85,
          pitch: 1.05,
          onDone: next,
          onError: next,
          onStopped: ends?.onStopped,
        });
      };
      const withDevice = () => {
        const known = deviceVoices.get(language);
        // At once where possible: some browsers only speak right after a tap.
        if (known !== undefined) speakAs(known);
        else void deviceVoice(language).then(speakAs);
      };
      if (part.clips === undefined) withDevice();
      else {
        ends?.wait(loadMs);
        playClips(part.clips, {
          speed: slow ? slowSpeed : 1,
          onDone: next,
          // Recordings that can't be fetched or played leave these words to the device.
          onError: withDevice,
          onTalking: () => ends?.wait(),
        });
      }
    };
    sayFrom(0);
  };
  if (pending === undefined) speak();
  else {
    void pending.then(() => {
      if (turn !== sayings) return;
      ends?.wait();
      speak();
    });
  }
  return stop;
}

/** How fast a recording plays when words are said slowly. */
const slowSpeed = 0.7;

/** The device's voice for each language. */
const voiceCodes: Readonly<Record<Language, string>> = { en: 'en-US', es: 'es-US', zh: 'zh-CN' };

/** A voice on the device, without an `id` where the device picks its own, or `none` that is private. */
type DeviceVoice = { readonly id?: string } | 'none';

/** The app's own voices are all on the device; a browser may also list ones that send words away. */
const inBrowser = Platform.OS === 'web';

/** The device's own voice for each language so far. The app's English one is the device's pick. */
const deviceVoices = new Map<Language, DeviceVoice>(inBrowser ? [] : [['en', {}]]);

/** How long to wait for the device to list its voices. */
const voicesMs = 500;

/**
 * A voice on this device for a language: a calm one we know, else the device's usual one, else the
 * exact language code, else any voice of the same language (an iPhone may have Spanish for Mexico
 * but not for the US), so a Spanish story is never read in an English voice. In a browser only a
 * voice that works on the device itself counts, since the others send the words, such as a child's
 * name, to the browser's maker; one that lists none in time has none for now.
 */
async function deviceVoice(language: Language): Promise<DeviceVoice> {
  const voice = await Promise.race([
    // Some browsers never answer when they have no voices.
    findVoice(language),
    new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), voicesMs)),
  ]);
  return voice ?? (inBrowser ? 'none' : {});
}

/** Finds that voice in the device's list, however long the list takes, and keeps it for later words. */
async function findVoice(language: Language): Promise<DeviceVoice | undefined> {
  const code = voiceCodes[language];
  const voices = await Speech.getAvailableVoicesAsync().catch(() => []);
  const speakers = voices.filter(
    (voice) =>
      base(voice.language) === base(code) &&
      (!inBrowser || ('localService' in voice && voice.localService === true)),
  );
  const found =
    speakers.find((voice) => calmVoices.test(voice.name)) ??
    speakers.find((voice) => 'isDefault' in voice && voice.isDefault === true) ??
    speakers.find((voice) => normal(voice.language) === normal(code)) ??
    speakers[0];
  if (found === undefined) return undefined;
  const chosen = { id: found.identifier };
  deviceVoices.set(language, chosen);
  return chosen;
}

/** Whether the device can say English words itself. Never answers in a browser that never lists its voices. */
export async function hasDeviceVoice(): Promise<boolean> {
  return !inBrowser || (await findVoice('en')) !== undefined;
}

/** Apple lists joke voices, such as Bad News, before these. */
const calmVoices = /^(Samantha|Paulina|Mónica|Ting-?ting)\b/i;

const normal = (code: string) => code.replace('_', '-').toLowerCase();
const base = (code: string) => normal(code).split('-')[0];

if (inBrowser && typeof document !== 'undefined') {
  // Found before the first tap, since some browsers only speak right after one.
  void deviceVoice('en');
  // Found again when the list changes: words for a voice that is gone go to the browser's first
  // one, which may send them away. Older browsers can't tell of changes.
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => {
    deviceVoices.clear();
    void deviceVoice('en');
  });
}

/** Counts `say` and `hush` calls, so words still waiting to start know when they are stale. */
let sayings = 0;

/** How long a word takes at most, and the slack on top, before a silent voice counts as done. */
const wordMs = 700;
const slackMs = 10_000;

/** The longest the words can take to say before a silent voice counts as having said them. */
function sayingMs(text: string, slow: boolean, language: Language): number {
  return readingMs(text, slow, language) + slackMs;
}

/** How long the words take to read. */
function readingMs(text: string, slow: boolean, language: Language): number {
  // Chinese has no spaces: about two characters to a word.
  const words = language === 'zh' ? text.length / 2 : tokens(text).length;
  return words * wordMs * (slow ? 2 : 1);
}

/**
 * Holds the cut-off callback of the words being said now, if any; cleared
 * when they end. Browsers report a cut-off voice as finished, failed or
 * stopped, so a cut the app makes is known here, not from the voice.
 */
let cutCurrent: (() => void) | undefined;

/**
 * The voice's done, stopped and error events, turned into one `onDone` call.
 * Words that `hush` or other words stop end as cut. A voice that fails counts
 * as having said the words, so nothing waits on it; one that never reports
 * (some browsers drop the events) counts as having said them once they had
 * time to be said.
 */
function endOnce(onDone: (how: SayEnd) => void, longestMs: number) {
  let ended = false;
  const end = (how: SayEnd) => {
    if (ended) return;
    ended = true;
    clearTimeout(silent);
    if (cutCurrent === cut) cutCurrent = undefined;
    onDone(how);
  };
  const cut = () => end('cut');
  cutCurrent = cut;
  let silent = setTimeout(() => end('said'), longestMs);
  return {
    onDone: () => end('said'),
    onError: () => end('said'),
    onStopped: cut,
    /**
     * Starts the wait for a silent voice over, `more` longer while words load: a
     * recording that plays on shows the voice is not silent.
     */
    wait: (more = 0) => {
      if (ended) return;
      clearTimeout(silent);
      silent = setTimeout(() => end('said'), longestMs + more);
    },
  };
}

/** How the words ended: said to the end, or cut off by `hush` or other words. */
export type SayEnd = 'said' | 'cut';

export interface SayOptions {
  readonly slow?: boolean;
  /** The language of the words; English when left out. */
  readonly language?: Language;
  /** What the words are recorded under, if not the words themselves: see `partInWord`. */
  readonly recorded?: string;
  /** An mp3 of the app's that says the words in a voice of their own, instead of the storyteller's. Website only. */
  readonly sound?: number;
  /** Only the device's own voice says them, never the recordings, as for words a family wrote. */
  readonly deviceOnly?: boolean;
  /** Called once when the voice stops: always, even if the device never reports. */
  readonly onDone?: (how: SayEnd) => void;
}

/** Whether the voice is saying something now; false if the device can't tell. */
export function isSpeaking(): Promise<boolean> {
  if (clipsPlaying()) return Promise.resolve(true);
  return Speech.isSpeakingAsync().catch(() => false);
}

/** Stops the voice mid-word. */
export function hush(): void {
  const cut = cutCurrent;
  sayings += 1;
  stopClips();
  void Speech.stop();
  // After the stop, so words the cut-off caller says next are not stopped too.
  cut?.();
}
