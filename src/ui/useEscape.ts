import { useEffect, useEffectEvent } from 'react';
import { Platform } from 'react-native';

/** Lets the Escape key close what is open, `on` while it is; only the web has a document to listen on. */
export function useEscape(close: () => void, on = true) {
  const onEscape = useEffectEvent(close);
  useEffect(() => {
    if (!on || Platform.OS !== 'web') return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onEscape();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [on]);
}
