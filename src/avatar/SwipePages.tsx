import { useReducedMotion } from '@reactive/silk-native';
import { useRef, useState, type ReactNode } from 'react';
import {
  Animated,
  Easing,
  Platform,
  StyleSheet,
  View,
  type GestureResponderEvent,
} from 'react-native';

/** How far a finger goes sideways before it is a swipe and no longer a tap. */
const slop = 10;
/** Room above and below for a picked choice's glow, which the edges would cut. */
const glow = 14;
const useNativeDriver = Platform.OS !== 'web';

/** How far a page with nowhere to go gives to a finger that has moved `dx`: less and less. */
const give = (dx: number) => (Math.sign(dx) * 44 * Math.abs(dx)) / (Math.abs(dx) + 120);

/** A mouse let go over a choice after a swipe also clicks it, which would pick it. */
function skipClick() {
  if (Platform.OS !== 'web') return;
  const stop = (event: Event) => {
    event.stopPropagation();
    event.preventDefault();
  };
  window.addEventListener('click', stop, true);
  setTimeout(() => window.removeEventListener('click', stop, true), 50);
}

/**
 * A page of choices that follows a sideways swipe and turns to the next or the
 * last one. Past the first and last page it gives a little and springs back.
 * Scrolling up and down stays with the list around it.
 */
export function SwipePages({
  page,
  pages,
  onTurn,
  beside = 0,
  children,
}: {
  readonly page: number;
  readonly pages: number;
  readonly onTurn: (to: number) => void;
  /** The same room left and right, where the page's edge has none of its own. */
  readonly beside?: number;
  readonly children: ReactNode;
}) {
  const reduced = useReducedMotion();
  const [x] = useState(() => new Animated.Value(0));
  const [width, setWidth] = useState(0);
  const from = useRef({ x: 0, y: 0, at: 0 });

  const moved = ({ nativeEvent: { pageX } }: GestureResponderEvent) => pageX - from.current.x;
  const has = (dx: number) => (dx < 0 ? page < pages - 1 : page > 0);
  const settle = () =>
    Animated.spring(x, { toValue: 0, speed: 16, bounciness: 9, useNativeDriver }).start();

  const letGo = (event: GestureResponderEvent) => {
    skipClick();
    const dx = moved(event);
    const quick = Math.abs(dx) / Math.max(1, Date.now() - from.current.at) > 0.35;
    if (!has(dx) || !(quick || Math.abs(dx) > width / 4)) return settle();
    const way = Math.sign(dx);
    const turn = () => onTurn(page - way);
    if (reduced) {
      x.setValue(0);
      return turn();
    }
    Animated.timing(x, {
      toValue: way * width,
      duration: 130,
      easing: Easing.out(Easing.quad),
      useNativeDriver,
    }).start(({ finished }) => {
      if (!finished) return;
      turn();
      x.setValue(-way * width * 0.6);
      Animated.spring(x, { toValue: 0, speed: 18, bounciness: 4, useNativeDriver }).start();
    });
  };

  const opacity = x.interpolate({
    inputRange: [-Math.max(width, 1), 0, Math.max(width, 1)],
    outputRange: [0.1, 1, 0.1],
  });
  return (
    <View
      style={[styles.edges, { paddingHorizontal: beside, marginHorizontal: -beside }]}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      onStartShouldSetResponderCapture={({ nativeEvent: { pageX, pageY } }) => {
        from.current = { x: pageX, y: pageY, at: Date.now() };
        return false;
      }}
      onMoveShouldSetResponderCapture={(e) => {
        const dx = Math.abs(moved(e));
        return dx > slop && dx > 1.5 * Math.abs(e.nativeEvent.pageY - from.current.y);
      }}
      onResponderGrant={() => x.stopAnimation()}
      onResponderMove={(e) => {
        const dx = moved(e);
        x.setValue(has(dx) ? dx : give(dx));
      }}
      onResponderRelease={letGo}
      onResponderTerminate={settle}
      onResponderTerminationRequest={() => false}
    >
      <Animated.View style={{ opacity, transform: [{ translateX: x }] }}>{children}</Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  edges: {
    overflow: 'hidden',
    paddingVertical: glow,
    marginVertical: -glow,
    // The browser keeps scrolling up and down; sideways is ours.
    ...(Platform.OS === 'web' && { touchAction: 'pan-y', userSelect: 'none' }),
  },
});
