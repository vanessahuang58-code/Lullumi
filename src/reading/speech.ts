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
    ...(onDone && { onDone, onStopped: onDone, onError: onDone }),
  });
}

export interface SayOptions {
  readonly slow?: boolean;
  /** Called once the voice stops, whether it finished or was cut off. */
  readonly onDone?: () => void;
}

/** Stops the voice mid-word. */
export function hush(): void {
  void Speech.stop();
}
