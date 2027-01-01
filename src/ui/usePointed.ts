import { useState } from 'react';

/** Whether a mouse, a finger or keyboard focus is on something, and the handlers that tell. */
export function usePointed() {
  const [touched, setTouched] = useState(false);
  const [focused, setFocused] = useState(false);
  const pointing = {
    onPointerEnter: () => setTouched(true),
    onPointerLeave: () => setTouched(false),
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
  };
  return { pointed: touched || focused, pointing };
}
