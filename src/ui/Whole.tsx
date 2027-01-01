import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Drawing } from './drawing';

/**
 * After this long, in ms, a look shows with whatever has loaded, for a connection that
 * hangs. Slow ones need up to half a minute, and half a face is worse than a wait.
 */
const patience = 60000;

/**
 * A drawing of many pictures, never half changed: the look shown before stays
 * until every piece of the new one is loaded and drawn, which takes seconds on
 * slow internet. It fills what it is in.
 */
export function Whole<Look>({
  look,
  meanwhile,
  children,
}: {
  /** What is drawn; plain data, so that two equal ones count as the same. */
  readonly look: Look;
  /** What to show until a look is drawn with nothing missing, when it is likely loaded already. */
  readonly meanwhile?: Look | undefined;
  readonly children: (look: Look) => ReactNode;
}) {
  const wanted = JSON.stringify(look);
  const [shown, setShown] = useState<{ readonly key: string; readonly look: Look }>();
  const first = meanwhile && { key: JSON.stringify(meanwhile), look: meanwhile };
  const before = shown ?? first;
  const layers = [...(before && before.key !== wanted ? [before] : []), { key: wanted, look }];
  return layers.map((layer) => (
    <Layer
      key={layer.key}
      hidden={layer.key !== shown?.key}
      onDrawn={(how) => {
        if (how === 'drawn' || !first || layer.key === first.key) setShown(layer);
      }}
    >
      {children(layer.look)}
    </Layer>
  ));
}

function Layer({
  hidden,
  onDrawn,
  children,
}: {
  readonly hidden: boolean;
  readonly onDrawn: (how: 'drawn' | 'missing') => void;
  readonly children: ReactNode;
}) {
  const waiting = useRef(0);
  const missing = useRef(false);
  const [drawn, setDrawn] = useState<'drawn' | 'missing'>();
  const begin = useCallback(() => {
    waiting.current += 1;
    return (how: 'drawn' | 'missing' | 'dropped') => {
      waiting.current -= 1;
      if (how === 'missing') missing.current = true;
      if (how !== 'dropped' && waiting.current === 0) {
        setDrawn(missing.current ? 'missing' : 'drawn');
      }
    };
  }, []);
  useEffect(() => {
    // The parts have begun by now, unless this device draws them itself.
    const none = waiting.current === 0;
    const late = setTimeout(
      () => setDrawn((how) => how ?? (none ? 'drawn' : 'missing')),
      none ? 0 : patience,
    );
    return () => clearTimeout(late);
  }, []);
  useEffect(() => {
    if (drawn && hidden) onDrawn(drawn);
  }, [drawn, hidden, onDrawn]);
  return (
    <View style={[StyleSheet.absoluteFill, hidden && styles.hidden]}>
      <Drawing value={begin}>{children}</Drawing>
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: { opacity: 0 },
});
