/**
 * A ref for the pager's frame. Focusing a button on a page that is still sliding in makes the
 * browser scroll that clipped frame to show the button, which leaves every page shifted (words
 * cut off at the edge) until the next page turn. The frame never scrolls on purpose, so any
 * scroll is undone at once.
 */
export function keepUnscrolled(frame: HTMLElement | null) {
  if (!frame) return undefined;
  const reset = () => {
    frame.scrollLeft = 0;
    frame.scrollTop = 0;
  };
  frame.addEventListener('scroll', reset);
  return () => frame.removeEventListener('scroll', reset);
}
