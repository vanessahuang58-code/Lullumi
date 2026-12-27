import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Whether the page this is on is the one showing. `onLeave` runs as it is
 * closed or another page opens over it: a page underneath stays mounted, so
 * unmounting alone would leave a microphone or a voice running.
 */
export function useInFront(onLeave: () => void): RefObject<boolean> {
  const inFront = useRef(true);
  const latest = useRef(onLeave);
  useEffect(() => {
    latest.current = onLeave;
  });
  useFocusEffect(
    useCallback(() => {
      inFront.current = true;
      return () => {
        inFront.current = false;
        latest.current();
      };
    }, []),
  );
  return inFront;
}

/** Whether the page this is on is the one showing, for what a page draws or reads aloud. */
export function useShowing(): boolean {
  const [showing, setShowing] = useState(true);
  useFocusEffect(
    useCallback(() => {
      setShowing(true);
      return () => setShowing(false);
    }, []),
  );
  return showing;
}
