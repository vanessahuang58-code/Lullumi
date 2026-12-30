import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Drawing } from './drawing';

/**
 * After this long, in ms, a look shows with whatever has loaded: soon when the
 * place is empty, and only for a connection that hangs when an older look fills it.
 */
const patience = { empty: 8000, filled: 60000 };

/**
 * A drawing of many pictures, never half changed: the look shown before stays
 * until every piece of the new one is loaded and drawn, which takes seconds on
 * slow internet. It fills what it is in.
 */
export function Whole<Look>({
  look,
  children,
}: {
  /** What is drawn; plain data, so that two equal ones count as the same. */
  readonly look: Look;
  readonly children: (look: Look) => ReactNode;
}) {
  const wanted = JSON.stringify(look);
  const [shown, setShown] = useState<{ readonly key: string; readonly look: Look }>();
  const layers =
    shown && shown.key !== wanted ? [shown, { key: wanted, look }] : [{ key: wanted, look }];
  return layers.map((layer) => (
    <Layer
      key={layer.key}
      patience={shown ? patience.filled : patience.empty}
      hidden={layer.key !== shown?.key}
      onDrawn={() => setShown(layer)}
    >
      {children(layer.look)}
    </Layer>
  ));
}

function Layer({
  patience: most,
  hidden,
  onDrawn,
  children,
}: {
  readonly patience: number;
  readonly hidden: boolean;
  readonly onDrawn: () => void;
  readonly children: ReactNode;
}) {
  const waiting = useRef(0);
  const [drawn, setDrawn] = useState(false);
  const begin = useCallback(() => {
    waiting.current += 1;
    return (done: boolean) => {
      waiting.current -= 1;
      if (done && waiting.current === 0) setDrawn(true);
    };
  }, []);
  useEffect(() => {
    // The parts have begun by now, unless this device draws them itself.
    const late = setTimeout(() => setDrawn(true), waiting.current === 0 ? 0 : most);
    return () => clearTimeout(late);
  }, [most]);
  useEffect(() => {
    if (drawn && hidden) onDrawn();
  }, [drawn, hidden, onDrawn]);
  return (
    <View style={[StyleSheet.absoluteFill, hidden && styles.hidden]}>
      <Drawing value={begin}>{children}</Drawing>
    </View>
  );
}

const styles = StyleSheet.create({ hidden: { opacity: 0 } });
