/**
 * Spread one onto a view to change what its taps sound like (`TapSound.web.tsx`):
 * `quiet` for page turns, `pop` where the child makes a character. React
 * Native's types lack `dataSet`, so they are plain objects.
 */
export const tapSounds: Readonly<Record<'quiet' | 'pop', object>> = {
  quiet: { dataSet: { taps: 'quiet' } },
  pop: { dataSet: { taps: 'pop' } },
};
