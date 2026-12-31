import { css } from 'react-native-reanimated';

/*
 * Each friend's own little move when a child taps them (Vanessa, 12-23: "the
 * wolf swishes its tail, the eagle flaps its wings, a little bit"). The
 * pictures are single paintings, so the whole friend moves in a way that reads
 * as the action. Every move plays once and settles back to where it started.
 */

/** Up, a squish as they land, and sit back down. */
const hop = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '35%': { transform: [{ translateY: -18 }, { scaleX: 0.97 }, { scaleY: 1.04 }] },
  '65%': { transform: [{ translateY: 0 }, { scaleX: 1.04 }, { scaleY: 0.96 }] },
  '82%': { transform: [{ translateY: -4 }] },
  '100%': { transform: [{ translateY: 0 }] },
});

/** Two quick bounces, like a bunny. */
const boing = css.keyframes({
  '0%': { transform: [{ translateY: 0 }] },
  '20%': { transform: [{ translateY: -16 }, { scaleY: 1.04 }] },
  '40%': { transform: [{ translateY: 0 }, { scaleY: 0.95 }] },
  '60%': { transform: [{ translateY: -10 }, { scaleY: 1.03 }] },
  '80%': { transform: [{ translateY: 0 }, { scaleY: 0.97 }] },
  '100%': { transform: [{ translateY: 0 }] },
});

/** Sways side to side from the feet, the way a tail swishes. */
const swish = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '20%': { transform: [{ rotate: '-5deg' }] },
  '45%': { transform: [{ rotate: '5deg' }] },
  '70%': { transform: [{ rotate: '-3deg' }] },
  '88%': { transform: [{ rotate: '1.5deg' }] },
  '100%': { transform: [{ rotate: '0deg' }] },
});

/** Lifts off with quick wing beats, then lands. */
const flap = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { scaleX: 1 }] },
  '15%': { transform: [{ translateY: -8 }, { scaleX: 1.07 }] },
  '30%': { transform: [{ translateY: -14 }, { scaleX: 0.95 }] },
  '45%': { transform: [{ translateY: -18 }, { scaleX: 1.07 }] },
  '60%': { transform: [{ translateY: -14 }, { scaleX: 0.95 }] },
  '75%': { transform: [{ translateY: -8 }, { scaleX: 1.05 }] },
  '100%': { transform: [{ translateY: 0 }, { scaleX: 1 }] },
});

/** A quick little scurry left and right. */
const scurry = css.keyframes({
  '0%': { transform: [{ translateX: 0 }] },
  '15%': { transform: [{ translateX: -7 }, { translateY: -3 }] },
  '30%': { transform: [{ translateX: 7 }] },
  '45%': { transform: [{ translateX: -6 }, { translateY: -3 }] },
  '60%': { transform: [{ translateX: 5 }] },
  '80%': { transform: [{ translateX: -2 }] },
  '100%': { transform: [{ translateX: 0 }] },
});

/** A big, slow, cuddly rock from one foot to the other. */
const waddle = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '25%': { transform: [{ rotate: '-6deg' }, { scaleY: 0.97 }] },
  '50%': { transform: [{ rotate: '0deg' }, { translateY: -4 }] },
  '75%': { transform: [{ rotate: '6deg' }, { scaleY: 0.97 }] },
  '100%': { transform: [{ rotate: '0deg' }] },
});

/** Stretches up tall, then settles. */
const stretch = css.keyframes({
  '0%': { transform: [{ scaleY: 1 }] },
  '40%': { transform: [{ scaleY: 1.1 }, { scaleX: 0.96 }] },
  '70%': { transform: [{ scaleY: 0.97 }, { scaleX: 1.02 }] },
  '100%': { transform: [{ scaleY: 1 }] },
});

/** Dives up in an arc and splashes back down, like a dolphin. */
const splash = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
  '35%': { transform: [{ translateY: -16 }, { rotate: '-8deg' }] },
  '65%': { transform: [{ translateY: -6 }, { rotate: '8deg' }] },
  '85%': { transform: [{ translateY: 2 }, { rotate: '-2deg' }] },
  '100%': { transform: [{ translateY: 0 }, { rotate: '0deg' }] },
});

/** Rears up on the back legs, then lands. */
const prance = css.keyframes({
  '0%': { transform: [{ rotate: '0deg' }] },
  '40%': { transform: [{ rotate: '-9deg' }, { translateY: -8 }] },
  '75%': { transform: [{ rotate: '2deg' }] },
  '100%': { transform: [{ rotate: '0deg' }] },
});

/** A gentle float up and down, glowing a little brighter. */
const glow = css.keyframes({
  '0%': { transform: [{ translateY: 0 }, { scale: 1 }] },
  '50%': { transform: [{ translateY: -12 }, { scale: 1.05 }] },
  '100%': { transform: [{ translateY: 0 }, { scale: 1 }] },
});

export const moves = css.create({
  hop: { animationName: hop, animationDuration: '0.8s', animationTimingFunction: 'ease-out' },
  boing: { animationName: boing, animationDuration: '0.9s', animationTimingFunction: 'ease-out' },
  swish: {
    animationName: swish,
    animationDuration: '1s',
    animationTimingFunction: 'ease-in-out',
  },
  flap: { animationName: flap, animationDuration: '1s', animationTimingFunction: 'ease-in-out' },
  scurry: {
    animationName: scurry,
    animationDuration: '0.7s',
    animationTimingFunction: 'ease-in-out',
  },
  waddle: {
    animationName: waddle,
    animationDuration: '1.2s',
    animationTimingFunction: 'ease-in-out',
  },
  stretch: {
    animationName: stretch,
    animationDuration: '1s',
    animationTimingFunction: 'ease-in-out',
  },
  splash: { animationName: splash, animationDuration: '1s', animationTimingFunction: 'ease-out' },
  prance: {
    animationName: prance,
    animationDuration: '0.9s',
    animationTimingFunction: 'ease-out',
  },
  glow: { animationName: glow, animationDuration: '1.2s', animationTimingFunction: 'ease-in-out' },
});

export type Move = keyof typeof moves;

/** How each kind of animal moves when tapped, and the sound word it says. */
export const animalMoves: Readonly<Record<string, { move: Move; says: string }>> = {
  Fox: { move: 'swish', says: 'Brr-ip!' },
  'Wolf pup': { move: 'swish', says: 'Awoo!' },
  Bunny: { move: 'boing', says: 'Boo-ip!' },
  Cat: { move: 'swish', says: 'Mew!' },
  Moonmoths: { move: 'flap', says: 'Ooo-ooo-ooo!' },
  Bear: { move: 'waddle', says: 'Grr-uff!' },
  Mouse: { move: 'scurry', says: 'Squeak!' },
  Axolotl: { move: 'scurry', says: 'Blub blub!' },
  Eagle: { move: 'flap', says: 'Screee!' },
  Giraffe: { move: 'stretch', says: 'Hmm-hmm!' },
  Raccoon: { move: 'scurry', says: 'Ch-ch-chip!' },
  Lion: { move: 'swish', says: 'Rrr-ow!' },
  Owl: { move: 'flap', says: 'Hoo hoo!' },
  Otter: { move: 'splash', says: 'Splish!' },
  Penguin: { move: 'waddle', says: 'Wenk wenk!' },
  'Red panda': { move: 'swish', says: 'Squee!' },
  Panda: { move: 'waddle', says: 'Munch!' },
  Turtle: { move: 'waddle', says: 'Slow and steady!' },
  Hedgehog: { move: 'scurry', says: 'Mip mip!' },
  Koala: { move: 'waddle', says: 'Yawn!' },
  Firefly: { move: 'glow', says: 'Zzzip!' },
  Dolphin: { move: 'splash', says: 'Eee-eee!' },
  Narwhal: { move: 'splash', says: 'Toot!' },
  Dinosaur: { move: 'waddle', says: 'Stomp!' },
  Dragon: { move: 'flap', says: 'Puff!' },
  Unicorn: { move: 'prance', says: 'Hee hee hee!' },
};

/** The animal's own move and sound word; a hop for any animal not listed. */
export function animalMove(animal: string): { move: Move; says: string } {
  return animalMoves[animal] ?? { move: 'hop', says: 'Hi!' };
}
