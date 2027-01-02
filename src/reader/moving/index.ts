// Made by scripts/moving/cut.py; do not edit.
import type { MovingPages } from './types';

/** What moves in each painted book, by story id, loaded only when the book is opened. */
export const movingBooks: ReadonlyMap<string, () => Promise<{ readonly default: MovingPages }>> =
  new Map([
    ['aliens-who-came-for-the-weekend', () => import('./books/aliens-who-came-for-the-weekend')],
    [
      'beauty-the-beast-and-the-borrowed-stars',
      () => import('./books/beauty-the-beast-and-the-borrowed-stars'),
    ],
    ['bell-under-the-lake-1', () => import('./books/bell-under-the-lake-1')],
    ['bell-under-the-lake-2', () => import('./books/bell-under-the-lake-2')],
    ['birthday-cake-that-ran-away', () => import('./books/birthday-cake-that-ran-away')],
    ['christmas-star', () => import('./books/christmas-star')],
    ['collected-clouds', () => import('./books/collected-clouds')],
    [
      'cousin-roz-only-brushes-on-race-day',
      () => import('./books/cousin-roz-only-brushes-on-race-day'),
    ],
    ['cowpoke-and-runaway-triceratops', () => import('./books/cowpoke-and-runaway-triceratops')],
    ['dinosaur-who-ate-the-homework', () => import('./books/dinosaur-who-ate-the-homework')],
    ['easter-egg-mystery', () => import('./books/easter-egg-mystery')],
    [
      'everyone-cries-when-olga-walks-in',
      () => import('./books/everyone-cries-when-olga-walks-in'),
    ],
    ['forest-that-forgot-to-glow', () => import('./books/forest-that-forgot-to-glow')],
    ['godfrey-bushwell-might-need-that', () => import('./books/godfrey-bushwell-might-need-that')],
    ['halloween-costume-came-alive', () => import('./books/halloween-costume-came-alive')],
    [
      'hansel-gretel-and-the-forgetting-house',
      () => import('./books/hansel-gretel-and-the-forgetting-house'),
    ],
    ['how-to-catch-a-snow-sprite', () => import('./books/how-to-catch-a-snow-sprite')],
    [
      'how-to-get-seven-goats-out-of-a-cave',
      () => import('./books/how-to-get-seven-goats-out-of-a-cave'),
    ],
    ['library-of-lost-yawns', () => import('./books/library-of-lost-yawns')],
    ['little-lamp-diwali', () => import('./books/little-lamp-diwali')],
    ['lunar-new-year-dragon', () => import('./books/lunar-new-year-dragon')],
    ['moon-who-lost-her-slippers', () => import('./books/moon-who-lost-her-slippers')],
    ['new-bunny-at-the-burrow', () => import('./books/new-bunny-at-the-burrow')],
    ['night-the-stars-fell-down', () => import('./books/night-the-stars-fell-down')],
    [
      'penguin-who-wanted-to-be-a-flamingo',
      () => import('./books/penguin-who-wanted-to-be-a-flamingo'),
    ],
    ['perfectly-normal-egg', () => import('./books/perfectly-normal-egg')],
    ['prince-pemrose-is-perfectly-safe', () => import('./books/prince-pemrose-is-perfectly-safe')],
    ['race-that-ran-on-lunch', () => import('./books/race-that-ran-on-lunch')],
    ['rapunzel-and-the-blossom-tower', () => import('./books/rapunzel-and-the-blossom-tower')],
    [
      'rennick-tattersnoot-is-going-to-tell',
      () => import('./books/rennick-tattersnoot-is-going-to-tell'),
    ],
    [
      'robot-who-couldnt-follow-instructions',
      () => import('./books/robot-who-couldnt-follow-instructions'),
    ],
    ['secret-garden-kingdom', () => import('./books/secret-garden-kingdom')],
    ['shark-ate-the-flute', () => import('./books/shark-ate-the-flute')],
    ['sock-monster-who-wanted-a-pair', () => import('./books/sock-monster-who-wanted-a-pair')],
    [
      'the-loveliest-baby-in-the-mango-wood',
      () => import('./books/the-loveliest-baby-in-the-mango-wood'),
    ],
    ['tin-soldier-and-the-paper-dancer', () => import('./books/tin-soldier-and-the-paper-dancer')],
    [
      'twelve-princesses-and-the-thirteenth-swan',
      () => import('./books/twelve-princesses-and-the-thirteenth-swan'),
    ],
    ['well-of-tiny-wishes', () => import('./books/well-of-tiny-wishes')],
    ['whale-with-the-hiccups', () => import('./books/whale-with-the-hiccups')],
    ['whatever-you-do-dont-say-itchy', () => import('./books/whatever-you-do-dont-say-itchy')],
  ]);
