import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

import { loadSaved, save } from '@/storage/device';
import { useInFront } from '@/ui/useInFront';

import { AskDialog } from './AskDialog';

/** Only a new family is asked: on this many first visits. */
const visitsAsked = 2;
/** How long a child does nothing before the question. */
export const quietMs = 30_000;
/** After this long on the page without an idea, a short pause is enough, however busy they were. */
export const longMs = 60_000;
/** How short that pause is. */
export const pauseMs = 4_000;

const visitsName = 'story-maker-visits';
/** Anything a child does in the browser that shows they are busy; the iPhone app doesn't tell yet. */
const busy = ['pointerdown', 'keydown', 'wheel', 'touchmove'] as const;

/**
 * On a family's first visits to the story maker, asks whether they would like a story starter
 * once the child has done nothing for a while. Once a visit at most.
 */
export function StarterOffer({
  waiting,
  onYes,
}: {
  /** Whether the page still waits for an idea: none is typed, being said or picked. */
  readonly waiting: boolean;
  readonly onYes: () => void;
}) {
  const [early] = useState(() => (loadSaved<number>(visitsName) ?? 0) < visitsAsked);
  const [state, setState] = useState<'not-asked' | 'open' | 'answered'>('not-asked');
  const inFront = useInFront(() => setState((now) => (now === 'open' ? 'answered' : now)));
  const opened = useRef(0);
  useEffect(() => {
    opened.current = Date.now();
    if (early) save(visitsName, (loadSaved<number>(visitsName) ?? 0) + 1);
  }, [early]);
  const mayAsk = early && waiting && state === 'not-asked';
  useEffect(() => {
    if (!mayAsk) return;
    let timer: ReturnType<typeof setTimeout>;
    const startClock = () => {
      clearTimeout(timer);
      const untilLong = opened.current + longMs - Date.now();
      timer = setTimeout(
        () => (inFront.current ? setState('open') : startClock()),
        Math.min(quietMs, Math.max(pauseMs, untilLong)),
      );
    };
    startClock();
    if (Platform.OS !== 'web') return () => clearTimeout(timer);
    for (const event of busy) window.addEventListener(event, startClock, { passive: true });
    return () => {
      clearTimeout(timer);
      for (const event of busy) window.removeEventListener(event, startClock);
    };
  }, [mayAsk, inFront]);
  const close = () => setState('answered');
  return (
    <AskDialog
      testID="starter-offer"
      open={state === 'open'}
      question="Need a story starter?"
      yes="💡 Yes, please!"
      no="No, thanks"
      onYes={() => {
        close();
        onYes();
      }}
      onNo={close}
    />
  );
}
