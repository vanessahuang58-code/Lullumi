import { use, useEffect, useRef } from 'react';
import type { ImageProps } from 'expo-image';

import { Drawing, type PartDone } from './drawing';
import { Image } from './Image';

/** An `Image` that `Whole` waits for before it shows what it is part of. */
export function WaitedImage(props: ImageProps) {
  const begin = use(Drawing);
  const waiting = useRef<PartDone>(undefined);
  /** A picture the browser kept can load before anything begins to wait. */
  const loaded = useRef(false);
  useEffect(() => {
    if (loaded.current) return;
    const done = begin?.();
    waiting.current = done;
    return () => {
      if (!loaded.current) done?.('dropped');
    };
  }, [begin]);
  const finish = (how: 'drawn' | 'missing') => {
    if (loaded.current) return;
    loaded.current = true;
    waiting.current?.(how);
  };
  return <Image {...props} onLoad={() => finish('drawn')} onError={() => finish('missing')} />;
}
