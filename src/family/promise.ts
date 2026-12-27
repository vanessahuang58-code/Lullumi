<<<<<<< HEAD
/**
 * The version of Lullumi's privacy promise a grown-up agrees to on the consent
 * step. Raise it when the promise changes, so families are asked again.
 */
export const promiseVersion = '2026-12-26';
=======
/** The privacy promise's version; a parent's OK names the version they agreed to. */
export const promiseVersion = '2026-12-27';

/**
 * What Lullumi promises about voices, for the privacy promise and for every
 * microphone button (`beside`, or `keyboard` where the phone's own keyboard
 * microphone is used instead). It is only true while no voice is saved or
 * sent anywhere: check every new use of the microphone against it.
 */
export const voicePromise = {
  short: 'We never keep or send anyone’s voice.',
  more: 'When the microphone is on, your device turns what it hears into words right there, and the sound is thrown away. No voice is saved or sent to us. On a phone that uses its keyboard’s microphone instead, that microphone belongs to Apple or Google, whose own privacy rules apply.',
  beside: 'Your voice stays on this device: it becomes words, then the sound is thrown away.',
  keyboard: 'This uses your keyboard’s microphone, which belongs to Apple or Google.',
} as const;
>>>>>>> 2ed1eb82f (Promise families that Lullumi never keeps or sends a voice)
