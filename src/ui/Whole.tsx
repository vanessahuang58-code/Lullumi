import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Spinner } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { Drawing } from './drawing';

/**
 * After this long, in ms, a look shows with whatever has loaded, for a connection that
 * hangs. Slow ones need up to half a minute, and half a face is worse than a wait.
 */
const patience = 60000;
/** An empty place says it is busy after this long, so quick loads don't flash. */
const busyAfter = 1200;

/**
 * A drawing of many pictures, never half changed: the look shown before stays
 * until every piece of the new one is loaded and drawn, which takes seconds on
 * slow internet. It fills what it is in.
 */
export function Whole<Look>({
  look,
  busy = false,
  children,
}: {
  /** What is drawn; plain data, so that two equal ones count as the same. */
  readonly look: Look;
  /** Whether a slow first load shows a spinner in the empty place. */
  readonly busy?: boolean;
  readonly children: (look: Look) => ReactNode;
}) {
  const wanted = JSON.stringify(look);
  const [shown, setShown] = useState<{ readonly key: string; readonly look: Look }>();
  const layers =
    shown && shown.key !== wanted ? [shown, { key: wanted, look }] : [{ key: wanted, look }];
  return (
    <>
      {layers.map((layer) => (
        <Layer key={layer.key} hidden={layer.key !== shown?.key} onDrawn={() => setShown(layer)}>
          {children(layer.look)}
        </Layer>
      ))}
      {busy && !shown ? <Busy /> : null}
    </>
  );
}

function Busy() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const later = setTimeout(() => setSlow(true), busyAfter);
    return () => clearTimeout(later);
  }, []);
  return slow ? (
    <View style={[StyleSheet.absoluteFill, styles.busy]} pointerEvents="none">
      <Spinner size="lg" />
    </View>
  ) : null;
}

function Layer({
  hidden,
  onDrawn,
  children,
}: {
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
    const late = setTimeout(() => setDrawn(true), waiting.current === 0 ? 0 : patience);
    return () => clearTimeout(late);
  }, []);
  useEffect(() => {
    if (drawn && hidden) onDrawn();
  }, [drawn, hidden, onDrawn]);
  return (
    <View style={[StyleSheet.absoluteFill, hidden && styles.hidden]}>
      <Drawing value={begin}>{children}</Drawing>
    </View>
  );
}

const styles = StyleSheet.create({
  hidden: { opacity: 0 },
  busy: { alignItems: 'center', justifyContent: 'center' },
});
