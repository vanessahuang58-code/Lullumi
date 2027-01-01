// Made by scripts/moving/cut.py; do not edit.
import type { MovingPages } from './types';

/** What moves in each painted book, by story id, loaded only when the book is opened. */
export const movingBooks: ReadonlyMap<string, () => Promise<{ readonly default: MovingPages }>> =
  new Map([
    [
      'beauty-the-beast-and-the-borrowed-stars',
      () => import('./books/beauty-the-beast-and-the-borrowed-stars'),
    ],
    ['birthday-cake-that-ran-away', () => import('./books/birthday-cake-that-ran-away')],
    ['christmas-star', () => import('./books/christmas-star')],
    ['collected-clouds', () => import('./books/collected-clouds')],
    ['dinosaur-who-ate-the-homework', () => import('./books/dinosaur-who-ate-the-homework')],
    ['easter-egg-mystery', () => import('./books/easter-egg-mystery')],
    [
      'everyone-cries-when-olga-walks-in',
      () => import('./books/everyone-cries-when-olga-walks-in'),
    ],
    ['forest-that-forgot-to-glow', () => import('./books/forest-that-forgot-to-glow')],
    ['halloween-costume-came-alive', () => import('./books/halloween-costume-came-alive')],
    [
      'hansel-gretel-and-the-forgetting-house',
      () => import('./books/hansel-gretel-and-the-forgetting-house'),
    ],
    ['library-of-lost-yawns', () => import('./books/library-of-lost-yawns')],
    ['little-lamp-diwali', () => import('./books/little-lamp-diwali')],
    ['lunar-new-year-dragon', () => import('./books/lunar-new-year-dragon')],
    ['moon-who-lost-her-slippers', () => import('./books/moon-who-lost-her-slippers')],
    ['night-the-stars-fell-down', () => import('./books/night-the-stars-fell-down')],
    [
      'penguin-who-wanted-to-be-a-flamingo',
      () => import('./books/penguin-who-wanted-to-be-a-flamingo'),
    ],
    ['perfectly-normal-egg', () => import('./books/perfectly-normal-egg')],
    ['race-that-ran-on-lunch', () => import('./books/race-that-ran-on-lunch')],
    ['rapunzel-and-the-blossom-tower', () => import('./books/rapunzel-and-the-blossom-tower')],
    [
      'robot-who-couldnt-follow-instructions',
      () => import('./books/robot-who-couldnt-follow-instructions'),
    ],
    ['secret-garden-kingdom', () => import('./books/secret-garden-kingdom')],
    ['sock-monster-who-wanted-a-pair', () => import('./books/sock-monster-who-wanted-a-pair')],
    ['tin-soldier-and-the-paper-dancer', () => import('./books/tin-soldier-and-the-paper-dancer')],
    [
      'twelve-princesses-and-the-thirteenth-swan',
      () => import('./books/twelve-princesses-and-the-thirteenth-swan'),
    ],
    ['whale-with-the-hiccups', () => import('./books/whale-with-the-hiccups')],
  ]);
