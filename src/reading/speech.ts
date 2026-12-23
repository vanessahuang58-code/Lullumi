import * as Speech from 'expo-speech';

import { tokens } from './words';

/**
 * Says words out loud with the device's own voice: free, and nothing leaves
 * the device. `slow` stretches each sound, for sounding a word out.
 */
export function say(text: string, { slow = false, onDone }: SayOptions = {}): void {
  hush();
  Speech.speak(text, {
    language: 'en-US',
    rate: slow ? 0.5 : 0.85,
    pitch: 1.05,
    ...(onDone && endOnce(onDone, text, slow)),
  });
}

/** How long a word takes at most, and the slack on top, before a silent voice counts as done. */
const wordMs = 700;
const slackMs = 10_000;

/** The longest the words can take to say before a silent voice counts as having said them. */
function sayingMs(text: string, slow: boolean): number {
  return tokens(text).length * wordMs * (slow ? 2 : 1) + slackMs;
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
function endOnce(onDone: (how: SayEnd) => void, text: string, slow: boolean) {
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
  const silent = setTimeout(() => end('said'), sayingMs(text, slow));
  return { onDone: () => end('said'), onError: () => end('said'), onStopped: cut };
}

/** How the words ended: said to the end, or cut off by `hush` or other words. */
export type SayEnd = 'said' | 'cut';

export interface SayOptions {
  readonly slow?: boolean;
  /** Called once when the voice stops: always, even if the device never reports. */
  readonly onDone?: (how: SayEnd) => void;
}

/** Whether the voice is saying something now; false if the device can't tell. */
export function isSpeaking(): Promise<boolean> {
  return Speech.isSpeakingAsync().catch(() => false);
}

/** Stops the voice mid-word. */
export function hush(): void {
  const cut = cutCurrent;
  void Speech.stop();
  // After the stop, so words the cut-off caller says next are not stopped too.
  cut?.();
}
