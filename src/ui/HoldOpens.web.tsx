import { useEffect } from 'react';

/** A touch at least this long may get no click from the browser, in ms. */
const long = 400;
/** How long the browser's own click may take to come, in ms. */
const patience = 120;

const clickable = 'a[href],button,[role=button],[role=link]';

/** What lights itself up while touched, so a child expects it to open. */
const heldThing = (target: EventTarget | null) => {
  const thing = target instanceof Element ? target.closest<HTMLElement>(clickable) : null;
  return thing?.closest('[data-own-glow]') ? thing : null;
};

/**
 * Opens what a finger held for a long time once it lifts, as a quick tap does.
 * iPhones send no click after a long hold, so nothing happened (Vanessa, 12-29).
 */
export function HoldOpens() {
  useEffect(() => {
    let held: { thing: HTMLElement; since: number } | undefined;
    let waiting: ReturnType<typeof setTimeout> | undefined;
    /** Opened here, so a late click from the browser must not open it again. */
    let opened: { thing: HTMLElement; at: number } | undefined;

    const down = ({ target, pointerType }: PointerEvent) => {
      const thing = pointerType !== 'mouse' ? heldThing(target) : null;
      held = thing ? { thing, since: performance.now() } : undefined;
    };
    const up = ({ clientX, clientY }: PointerEvent) => {
      const { thing, since } = held ?? {};
      held = undefined;
      if (!thing || since === undefined || performance.now() - since < long) return;
      if (!thing.contains(document.elementFromPoint(clientX, clientY))) return;
      waiting = setTimeout(() => {
        opened = { thing, at: performance.now() };
        thing.click();
      }, patience);
    };
    const cancel = () => {
      held = undefined;
    };
    const click = (event: MouseEvent) => {
      if (!event.isTrusted) return;
      clearTimeout(waiting);
      const again = opened && performance.now() - opened.at < 700;
      if (again && opened?.thing.contains(event.target as Node)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    // The phone's own long-press menu would take the touch away.
    const menu = (event: MouseEvent) => {
      if (held) event.preventDefault();
    };

    window.addEventListener('pointerdown', down, true);
    window.addEventListener('pointerup', up, true);
    window.addEventListener('pointercancel', cancel, true);
    window.addEventListener('click', click, true);
    window.addEventListener('contextmenu', menu, true);
    return () => {
      clearTimeout(waiting);
      window.removeEventListener('pointerdown', down, true);
      window.removeEventListener('pointerup', up, true);
      window.removeEventListener('pointercancel', cancel, true);
      window.removeEventListener('click', click, true);
      window.removeEventListener('contextmenu', menu, true);
    };
  }, []);
  return null;
}
