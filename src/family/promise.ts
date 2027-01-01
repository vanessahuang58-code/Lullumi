/**
 * The version of Lullumi's privacy promise a grown-up agrees to on the consent
 * step. Raise it when the promise changes, so families are asked again.
 */
export const promiseVersion = '2026-12-29c';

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

/**
 * What Lullumi says about painting made stories: in the privacy promise, and in
 * the note beside each button that makes one, where stories are painted. Check
 * it when what the app sends changes (`sceneForPainter` in
 * src/storyMaker/livePictures.ts).
 */
export const paintingPromise = {
  short: 'An AI picture service paints the stories your family makes.',
  more: 'To paint a story your family makes, we send the service a short description of each page, which can use words from the idea, and of your child’s character: the hair, skin and clothes, and girl or boy. We take out your child’s name first. We don’t keep the descriptions.',
  beside:
    'Grown-ups: an AI picture service paints your story. We send it a short description of each page, without your child’s name.',
} as const;
