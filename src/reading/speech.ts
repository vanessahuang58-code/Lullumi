import * as Speech from 'expo-speech';

import type { Language } from '@/language/language';

import {
  clipsPlaying,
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
 * are free, and nothing leaves the device. `slow` says them more slowly,
 * for a word a child is learning. The recordings are in English, so words in
 * another `language` use the device's voice for it.
 * Returns how to stop these words, which leaves any said after them alone.
 */
export function say(
  text: string,
  { slow = false, language = 'en', recorded = text, voice: chosen, onDone }: SayOptions = {},
): () => void {
  hush();
  const turn = ++sayings;
  const stop = () => {
    if (turn === sayings) hush();
  };
  const deviceOnly = language !== 'en' || chosen !== undefined;
  const pending = deviceOnly ? undefined : prepareNarration(recorded);
  const ends = onDone && endOnce(onDone, sayingMs(text, slow, language));
  if (pending) ends?.wait(loadMs);
  const speak = (voice?: string) => {
    // Without a recording, the device says the words, not the name they are recorded under.
    const parts = deviceOnly
      ? [{ words: text }]
      : partsOf(recorded).map((part) => (recorded === text ? part : { ...part, words: text }));
    const sayFrom = (at: number) => {
      // Other words, or a hush, came while the recordings loaded or the last part was said.
      if (turn !== sayings) return;
      const part = parts[at];
      if (part === undefined) return ends?.onDone();
      const next = () => sayFrom(at + 1);
      const withDevice = () =>
        Speech.speak(part.words, {
          language: voiceCodes[language],
          voice,
          rate: slow ? 0.5 : 0.85,
          pitch: 1.05,
          onDone: next,
          onError: next,
          onStopped: ends?.onStopped,
        });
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
  if (chosen !== undefined) {
    speak(chosen);
    return stop;
  }
  if (language !== 'en') {
    const known = deviceVoices.get(language);
    // At once where possible: some browsers only speak right after a tap.
    if (known !== undefined) speak(known);
    else {
      void deviceVoice(voiceCodes[language]).then((voice) => {
        if (voice !== undefined) deviceVoices.set(language, voice);
        speak(voice);
      });
    }
    return stop;
  }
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

/** The device's own voice found for each language so far. */
const deviceVoices = new Map<Language, string>();

/** How long to wait for the device to list its voices before leaving the choice to it. */
const voicesMs = 500;

/**
 * A voice on this device for a language code: the exact one, else any voice of the same language
 * (an iPhone may have Spanish for Mexico but not for the US), so a Spanish story is never read in
 * an English voice. A voice that works on the device itself comes before one that sends the words
 * away to be spoken. None when the device doesn't list one; the code alone then picks.
 */
async function deviceVoice(code: string): Promise<string | undefined> {
  const voices = await Promise.race([
    // Some browsers never answer when they have no voices.
    Speech.getAvailableVoicesAsync().catch(() => []),
    new Promise<[]>((resolve) => setTimeout(() => resolve([]), voicesMs)),
  ]);
  const speakers = voices.filter((voice) => base(voice.language) === base(code));
  const here = speakers.filter(isHere);
  return closest(here.length > 0 ? here : speakers, code)?.identifier;
}

/**
 * An English voice that works on this device itself, for words a family wrote:
 * a browser may otherwise pick one that sends them to its maker to be spoken.
 * None when every voice does, or the browser never lists any.
 */
export async function privateVoice(): Promise<string | undefined> {
  const voices = await Speech.getAvailableVoicesAsync().catch(() => []);
  const english = voices.filter((voice) => base(voice.language) === 'en' && isHere(voice));
  return closest(english, voiceCodes.en)?.identifier;
}

const normal = (language: string) => language.replace('_', '-').toLowerCase();
const base = (language: string) => normal(language).split('-')[0];

/** Only browsers say where a voice works; the app's own voices are all on the device. */
function isHere(voice: Speech.Voice): boolean {
  return !('localService' in voice) || voice.localService === true;
}

/** The voice for exactly this language code, else the first. */
function closest(voices: readonly Speech.Voice[], code: string): Speech.Voice | undefined {
  return voices.find((voice) => normal(voice.language) === normal(code)) ?? voices[0];
}

/** Counts `say` and `hush` calls, so words still waiting to start know when they are stale. */
let sayings = 0;

/** How long a word takes at most, and the slack on top, before a silent voice counts as done. */
const wordMs = 700;
const slackMs = 10_000;

/** The longest the words can take to say before a silent voice counts as having said them. */
function sayingMs(text: string, slow: boolean, language: Language): number {
  // Chinese has no spaces: about two characters to a word.
  const words = language === 'zh' ? text.length / 2 : tokens(text).length;
  return words * wordMs * (slow ? 2 : 1) + slackMs;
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
  /** One of the device's voices to say them with, such as `privateVoice`; never the recordings. */
  readonly voice?: string;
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
