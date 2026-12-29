import { starsOn } from './starsOn';

/** Days with Lullumi that light all the stars: the last of them makes an extra story. */
export const starsToLight = 5;

/** The most extra new stories any day can bring. */
export const mostExtra = starsOn ? 1 : 0;

/** The extra new stories made on the day that is the `days`th with Lullumi. */
export const extraStories = (days: number) => (days % starsToLight === 0 ? mostExtra : 0);

/** New stories on that day, when the plan makes `most`. */
export const withExtra = (most: number, days: number) => most + extraStories(days);

/** How many stars are lit, for the child. Lit stars stay through missed days; a new set follows each full one. */
export function starsInWords(days: number): string {
  if (extraStories(days))
    return `${'★'.repeat(starsToLight)} All ${starsToLight} stars are lit! You get an extra story today.`;
  const lit = days % starsToLight;
  const sky = '★'.repeat(lit) + '☆'.repeat(starsToLight - lit);
  return `${sky} ${lit} of ${starsToLight} stars lit. Light them all for an extra story!`;
}
