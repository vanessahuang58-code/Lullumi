import * as Speech from 'expo-speech';

/**
 * Says words out loud with the device's own voice: free, and nothing leaves
 * the device. `slow` stretches each sound, for sounding a word out.
 */
export function say(text: string, { slow = false, onDone }: SayOptions = {}): void {
  void Speech.stop();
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
  return text.split(/\s+/u).length * wordMs * (slow ? 2 : 1) + slackMs;
}

/**
 * The voice's done, stopped and error events, turned into one `onDone` call.
 * A voice that fails or never reports (some browsers drop the events) counts
 * as having said the words once they had time to be said.
 */
function endOnce(onDone: (how: SayEnd) => void, text: string, slow: boolean) {
  let ended = false;
  const end = (how: SayEnd) => {
    if (ended) return;
    ended = true;
    clearTimeout(silent);
    onDone(how);
  };
  const silent = setTimeout(() => end('said'), sayingMs(text, slow));
  return { onDone: () => end('said'), onError: () => end('said'), onStopped: () => end('cut') };
}

/** How the words ended: said to the end, or cut off by `hush` or other words. */
export type SayEnd = 'said' | 'cut';

export interface SayOptions {
  readonly slow?: boolean;
  /** Called once when the voice stops: always, even if the device never reports. */
  readonly onDone?: (how: SayEnd) => void;
}

/** Stops the voice mid-word. */
export function hush(): void {
  void Speech.stop();
}
