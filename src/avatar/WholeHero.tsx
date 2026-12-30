import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { kidSize } from './art';
import { Drawing } from './drawing';
import { Hero, Sway } from './Hero';
import type { LookValues } from './look';
import type { PoseName } from './poses';

/** After this long, in ms, a look shows with whatever has loaded. */
const patience = 8000;

/**
 * The kid as picked, never half changed: the look worn before stays until every
 * piece of the new one is loaded and drawn, which takes seconds on slow internet.
 */
export function WholeHero({
  look,
  still,
  pose,
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly pose?: PoseName;
}) {
  const wanted = JSON.stringify(look);
  const [shown, setShown] = useState<{ readonly key: string; readonly look: LookValues }>();
  const layers =
    shown && shown.key !== wanted ? [shown, { key: wanted, look }] : [{ key: wanted, look }];
  const { w, h } = kidSize[look.kid];
  return (
    <View style={{ width: w, height: h }}>
      <Sway still={still}>
        {layers.map((layer) => (
          <Layer
            key={layer.key}
            look={layer.look}
            still={still}
            pose={pose}
            hidden={layer.key !== shown?.key}
            onDrawn={() => setShown(layer)}
          />
        ))}
      </Sway>
    </View>
  );
}

function Layer({
  look,
  still,
  pose,
  hidden,
  onDrawn,
}: {
  readonly look: LookValues;
  readonly still: boolean;
  readonly pose: PoseName | undefined;
  readonly hidden: boolean;
  readonly onDrawn: () => void;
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
      <Drawing value={begin}>
        <Hero look={look} still={still} sways={false} {...(pose && { pose })} />
      </Drawing>
    </View>
  );
}

const styles = StyleSheet.create({ hidden: { opacity: 0 } });
