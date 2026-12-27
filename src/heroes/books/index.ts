import type { HeroDrawings } from '../heroArt';

/**
 * Where each piece goes in the books that star the visitor's child, by story
 * id; scripts/heroes/README.md says how a book gets one. Loaded with the book.
 */
export const heroBooks: ReadonlyMap<string, () => Promise<{ readonly default: HeroDrawings }>> =
  new Map([
    [
      'bubblegum-bubble-ride',
      () =>
        import('./bubblegum-bubble-ride.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'butterflys-big-change',
      () =>
        import('./butterflys-big-change.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'collected-clouds',
      () =>
        import('./collected-clouds.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'day-the-colors-got-mixed-up',
      () =>
        import('./day-the-colors-got-mixed-up.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'dinosaur-who-ate-the-homework',
      () =>
        import('./dinosaur-who-ate-the-homework.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'dragon-who-only-blew-bubbles',
      () =>
        import('./dragon-who-only-blew-bubbles.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'forest-that-forgot-to-glow',
      () =>
        import('./forest-that-forgot-to-glow.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'great-galaxy-bubble',
      () =>
        import('./great-galaxy-bubble.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'hero-school-test-day',
      () =>
        import('./hero-school-test-day.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
    [
      'journey-of-a-raindrop',
      () =>
        import('./journey-of-a-raindrop.json') as unknown as Promise<{
          default: HeroDrawings;
        }>,
    ],
  ]);
