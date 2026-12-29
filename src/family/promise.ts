/**
 * The version of Lullumi's privacy promise a grown-up agrees to on the consent
 * step. Raise it when the promise changes, so families are asked again.
 */
export const promiseVersion = '2026-12-29b';

/**
 * What Lullumi promises about voices, for the privacy promise and for every
 * microphone button (`beside`, or `keyboard` where the phone's own keyboard
 * microphone is used instead). It is only true while no voice is saved or
 * sent anywhere: check every new use of the microphone against it.
 */
export const voicePromise = {
  short: 'We never keep or send anyone’s voice.',
  more: 'When the microphone is on, your device turns what it hears into words or sounds right there, and the sound is thrown away. No voice is saved or sent to us. Where a device uses its keyboard’s microphone instead (often on iPhone and iPad), that microphone belongs to the device’s maker, such as Apple or Google, which may receive the sound under its own privacy rules.',
  beside: 'Your voice stays on this device, and the sound is thrown away right after.',
  keyboard:
    'This uses your keyboard’s microphone, which belongs to your device’s maker, such as Apple or Google.',
} as const;
