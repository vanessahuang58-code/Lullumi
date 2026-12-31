import { useEffect, useRef, useState, type FocusEvent, type PointerEvent } from 'react';

/** All the ways a finger's touch can end. iPhones sometimes send only some of them after a long hold. */
const ends = ['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'blur', 'pagehide'] as const;

/** Calls `letGo` once, when the finger lifts, slides off `spot`, or the page goes away. */
function untilLifted(spot: Element, letGo: () => void) {
  const slid = ({ clientX, clientY }: globalThis.PointerEvent) => {
    // A finger's events stay with what it first touched, so ask what is under it now.
    if (!spot.contains(document.elementFromPoint(clientX, clientY))) letGo();
  };
  for (const end of ends) window.addEventListener(end, letGo, true);
  window.addEventListener('pointermove', slid, true);
  return () => {
    for (const end of ends) window.removeEventListener(end, letGo, true);
    window.removeEventListener('pointermove', slid, true);
  };
}

/**
 * Whether a mouse, a finger or keyboard focus is on something, and the handlers
 * that tell. A finger counts only while it is down: the focus a tap leaves
 * behind doesn't, or the thing would stay lit (Vanessa's iPhone, 12-29).
 */
export function usePointed() {
  const [touched, setTouched] = useState(false);
  const [focused, setFocused] = useState(false);
  const stop = useRef<() => void>(undefined);
  const letGo = () => {
    stop.current?.();
    stop.current = undefined;
    setTouched(false);
  };
  useEffect(() => () => stop.current?.(), []);
  const pointing = {
    onPointerEnter: ({ pointerType, currentTarget }: PointerEvent) => {
      stop.current?.();
      stop.current =
        pointerType === 'mouse'
          ? undefined
          : untilLifted(currentTarget, () => {
              letGo();
              setFocused(false);
            });
      setTouched(true);
    },
    onPointerLeave: letGo,
    onFocus: ({ target }: FocusEvent) => setFocused(target.matches(':focus-visible')),
    onBlur: () => setFocused(false),
  };
  return { pointed: touched || focused, pointing };
}
