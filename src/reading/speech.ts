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
    ...(onDone && doneOnce(onDone, text, slow)),
  });
}

/** How long a word takes at most, and the slack on top, before a silent voice counts as done. */
const wordMs = 700;
const slackMs = 10_000;

/**
 * The voice's done, stopped and error events, calling `onDone` once. A voice
 * that never reports (some browsers drop the events) still counts as done
 * once the words have had time to be said.
 */
function doneOnce(onDone: () => void, text: string, slow: boolean) {
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(silent);
    onDone();
  };
  const words = text.split(/\s+/u).length;
  const silent = setTimeout(finish, words * wordMs * (slow ? 2 : 1) + slackMs);
  return { onDone: finish, onStopped: finish, onError: finish };
}

export interface SayOptions {
  readonly slow?: boolean;
  /** Called once the voice stops, whether it finished, was cut off or never reported. */
  readonly onDone?: () => void;
}

/** Stops the voice mid-word. */
export function hush(): void {
  void Speech.stop();
}
