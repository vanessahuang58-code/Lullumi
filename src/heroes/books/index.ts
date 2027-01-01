import type { HeroDrawings } from '../heroArt';

type Drawn = Promise<{ readonly default: HeroDrawings }>;

/** TypeScript reads each JSON file's own shape, such as lists of any length for boxes of four. */
const drawn = (file: Promise<unknown>) => file as Drawn;

/**
 * Where each piece goes in the books that star the visitor's child, by story
 * id; scripts/heroes/README.md says how a book gets one. Loaded with the book.
 */
export const heroBooks: ReadonlyMap<string, () => Drawn> = new Map([
  ['bubblegum-bubble-ride', () => drawn(import('./bubblegum-bubble-ride.json'))],
  ['butterflys-big-change', () => drawn(import('./butterflys-big-change.json'))],
  ['captain-whiskers', () => drawn(import('./captain-whiskers.json'))],
  ['collected-clouds', () => drawn(import('./collected-clouds.json'))],
  ['day-the-colors-got-mixed-up', () => drawn(import('./day-the-colors-got-mixed-up.json'))],
  ['dinosaur-who-ate-the-homework', () => drawn(import('./dinosaur-who-ate-the-homework.json'))],
  ['dragon-who-only-blew-bubbles', () => drawn(import('./dragon-who-only-blew-bubbles.json'))],
  ['easter-egg-mystery', () => drawn(import('./easter-egg-mystery.json'))],
  ['forest-that-forgot-to-glow', () => drawn(import('./forest-that-forgot-to-glow.json'))],
  ['great-galaxy-bubble', () => drawn(import('./great-galaxy-bubble.json'))],
  ['great-jelly-wobble', () => drawn(import('./great-jelly-wobble.json'))],
  ['haunted-house-pumpkin-street', () => drawn(import('./haunted-house-pumpkin-street.json'))],
  ['hero-school-test-day', () => drawn(import('./hero-school-test-day.json'))],
  ['hush-goes-the-wheat', () => drawn(import('./hush-goes-the-wheat.json'))],
  ['journey-of-a-raindrop', () => drawn(import('./journey-of-a-raindrop.json'))],
  ['mermaid-who-lost-her-voice', () => drawn(import('./mermaid-who-lost-her-voice.json'))],
  ['moonmoths-lost-lullaby', () => drawn(import('./moonmoths-lost-lullaby.json'))],
  [
    'robot-who-couldnt-follow-instructions',
    () => drawn(import('./robot-who-couldnt-follow-instructions.json')),
  ],
  ['why-do-we-sleep', () => drawn(import('./why-do-we-sleep.json'))],
]);
