/**
 * Marks the web's shared hover glow (`src/theme/hoverGlow.ts`) looks for. Spread
 * one onto a view. React Native's types lack `dataSet`, so these are plain objects.
 */

/** What is inside lights itself up, so the shared glow stays off it. */
export const ownGlow: object = { dataSet: { ownGlow: '' } };

/** In something to click, the part that glows instead of the whole, such as a book's cover. */
export const glowHere: object = { dataSet: { glowHere: '' } };
