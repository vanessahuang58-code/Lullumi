/** Long enough for a child's double tap to count as one. */
const doubleTapMs = 500;

/** A check that says whether a tap is the second of a double tap, to skip it. */
export function doubleTaps(): () => boolean {
  let last = -Infinity;
  return () => {
    const now = performance.now();
    if (now - last < doubleTapMs) return true;
    last = now;
    return false;
  };
}
