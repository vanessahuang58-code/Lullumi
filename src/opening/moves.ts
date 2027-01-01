import { css } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';

import { columns, kidClips, pairClips, starTurns } from './clips';
import {
  kid,
  kidMoment,
  pair,
  pairMoment,
  star,
  starMoment,
  starScale,
  times,
  word,
  type Place,
} from './story';
import { pieces } from './writing';

// The story as the CSS animations that play it, worked out once.

/** How long the opening takes to make way, in milliseconds. */
export const fadeOut = 450;

export const percent = (part: number): `${number}%` => `${Math.round(part * 1e5) / 1e3}%`;

type Look = Pick<ViewStyle, 'opacity' | 'transform'>;

/** Plays `look` from the first second to the last, `aSecond` moments a second: 60 for what
    travels or switches, fewer for what changes softly. */
function throughout(look: (t: number) => Look, aSecond = 30) {
  const frames = Math.round(times.end * aSecond);
  const keyframes: Record<`${number}%`, Look> = {};
  for (let i = 0; i <= frames; i++) {
    keyframes[percent(i / frames)] = look((i / frames) * times.end);
  }
  return {
    animationName: css.keyframes(keyframes),
    animationDuration: `${times.end}s`,
    animationTimingFunction: 'linear',
    animationFillMode: 'both',
  } as const;
}

/** Too faint to see. A browser skips the painting, and the unpacking, of what isn't there at all. */
export const unseen = 0.004;

/** Shows at once, or not at all, as `shows` says. */
function onlyWhile(shows: (t: number) => boolean, otherwise = 0) {
  return throughout((t) => ({ opacity: shows(t) ? 1 : otherwise }), 60);
}

export function movesOf(who: (t: number) => Place) {
  const place = (t: number): Look => {
    const { x, y } = who(t);
    return {
      transform: [
        { translateX: percent(x / word.width) },
        { translateY: percent(y / word.height) },
      ],
    };
  };
  return {
    start: place(0),
    sky: throughout((t) => ({ transform: [{ translateY: percent(who(t).sky ?? 0) }] })),
    place: throughout(place, 60),
    turn: throughout((t) => {
      const { turn = 0, wide = 1, tall = 1 } = who(t);
      return {
        transform: [{ rotate: `${turn.toFixed(1)}deg` }, { scaleX: wide }, { scaleY: tall }],
      };
    }, 60),
  };
}

export const kidMoves = movesOf(kid);
export const starMoves = movesOf(star);
export const pairMoves = movesOf(pair);

/** Slides a sheet of `count` moments behind its window, so that `momentAt` shows. */
function film(momentAt: (t: number) => number, count: number) {
  const rows = Math.ceil(count / columns);
  const at = (moment: number): Look => ({
    transform: [
      { translateX: percent(-(moment % columns) / columns) },
      { translateY: percent(-Math.floor(moment / columns) / rows) },
    ],
  });
  const keyframes: Record<`${number}%`, Look> = {};
  const frames = Math.round(times.end * 60);
  let shown = -1;
  for (let i = 0; i < frames; i++) {
    const moment = momentAt((i / frames) * times.end);
    if (moment !== shown) keyframes[percent(i / frames)] = at(moment);
    shown = moment;
  }
  keyframes['100%'] = at(shown);
  return {
    rows,
    start: at(momentAt(0)),
    plays: {
      animationName: css.keyframes(keyframes),
      animationDuration: `${times.end}s`,
      // Each moment stays until the next one.
      animationTimingFunction: 'step-end',
      animationFillMode: 'both',
    } as const,
  };
}

const countOf = (clips: Record<string, readonly [first: number, count: number]>) =>
  Object.values(clips).reduce((sum, [, count]) => sum + count, 0);

export const films = {
  kid: film(kidMoment, countOf(kidClips)),
  star: film(starMoment, starTurns),
  pair: film(pairMoment, countOf(pairClips)),
};

/** When a piece of the gold word is written: as the star passes. */
export const pieceAt = (n: number) =>
  times.writes + (n / pieces.length) * (times.written - times.writes);

const once = (name: Record<`${number}%`, Look>, seconds: number, from = 0) =>
  ({
    animationName: css.keyframes(name),
    animationDuration: `${seconds}s`,
    animationDelay: `${from}s`,
    animationTimingFunction: 'ease-in-out',
    animationFillMode: 'both',
  }) as const;

export const moves = {
  leaving: once({ '0%': { opacity: 1 }, '100%': { opacity: 0 } }, fadeOut / 1000),
  dayFades: once({ '0%': { opacity: 1 }, '100%': { opacity: 0 } }, 0.9, times.night),
  cloudsSink: once(
    {
      '0%': { opacity: 1, transform: [{ translateY: '0%' }] },
      '70%': { opacity: 1, transform: [{ translateY: '55%' }] },
      '100%': { opacity: 0, transform: [{ translateY: '100%' }] },
    },
    0.95,
    times.night - 0.05,
  ),
  puffs: once(
    {
      '0%': { opacity: 0, transform: [{ scale: 0.3 }] },
      '20%': { opacity: 0.95, transform: [{ scale: 0.7 }] },
      '100%': { opacity: 0, transform: [{ scale: 1.25 }] },
    },
    0.55,
  ),
  written: once({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }, 0.09),
  whole: once({ '0%': { opacity: 0 }, '100%': { opacity: 1 } }, 0.3, times.written + 0.1),
  shimmers: throughout((t) => {
    const lit = Math.min(1, Math.max(0, (t - times.written) / 0.4));
    return { opacity: lit * (0.62 + 0.38 * Math.sin((t - times.written) * 5)) };
  }, 12),
  saysHi: once(
    {
      '0%': { opacity: 0, transform: [{ scale: 0.3 }] },
      '60%': { opacity: 1, transform: [{ scale: 1.12 }] },
      '100%': { opacity: 1, transform: [{ scale: 1 }] },
    },
    0.4,
    times.waves,
  ),
  alone: onlyWhile((t) => t < times.together),
  handInHand: onlyWhile((t) => t >= times.together, unseen),
  tail: throughout((t) => ({
    opacity: t > times.starReturns && t < times.written + 0.25 ? 0.9 : 0,
  })),
  starSize: throughout((t) => ({ transform: [{ scale: starScale(t) }] })),
  starJets: onlyWhile((t) => t > times.starLeaves && t < times.starLeaves + 0.7),
  kidJets: onlyWhile(
    (t) =>
      (t > times.kidLeaves && t < times.kidLeaves + 0.8) ||
      (t > times.kidReturns && t < times.together - 0.05),
  ),
};
