import { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, type PressableProps } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { Image } from '@/ui/Image';

import { stickerArt } from './art';
import { onPage, type Spot, type Sticker } from './stickers';

/** How far an arrow key moves a sticker, in percent of the page. */
const keySteps: Readonly<Record<string, Spot>> = {
  ArrowLeft: { x: -3, y: 0 },
  ArrowRight: { x: 3, y: 0 },
  ArrowUp: { x: 0, y: -3 },
  ArrowDown: { x: 0, y: 3 },
};

/**
 * A sticker the child drags anywhere on the page. A tap makes one on the page
 * wiggle, and puts a new one down where `home` is; arrow keys move it too.
 */
export function DraggableSticker({
  sticker,
  label,
  at,
  home,
  tilt,
  size,
  page,
  onPlace,
}: {
  readonly sticker: Sticker;
  readonly label: string;
  /** Where it shows, in percent of the page. */
  readonly at: Spot;
  /** Where a tap puts a sticker that is still waiting. */
  readonly home: Spot;
  readonly tilt: number;
  readonly size: number;
  readonly page: { readonly width: number; readonly height: number };
  readonly onPlace: (at: Spot) => void;
}) {
  const still = useReducedMotion();
  const waiting = !sticker.at;
  const x = useSharedValue(at.x);
  const y = useSharedValue(at.y);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const turn = useSharedValue(tilt);
  const [held, setHeld] = useState(false);
  /** A drag also ends in a press, which must not count as a tap. */
  const dragged = useRef(false);
  const { width, height } = page;

  useEffect(() => {
    x.set(at.x);
    y.set(at.y);
  }, [x, y, at.x, at.y]);

  function pickUp() {
    dragged.current = true;
    setHeld(true);
  }
  function putDown(toX: number, toY: number) {
    setHeld(false);
    onPlace(onPage({ x: toX, y: toY }));
    setTimeout(() => {
      dragged.current = false;
    }, 50);
  }
  const pan = usePanGesture({
    minDistance: 6,
    onActivate: () => {
      startX.set(x.get());
      startY.set(y.get());
      scheduleOnRN(pickUp);
    },
    onUpdate: (event) => {
      x.set(Math.min(93, Math.max(7, startX.get() + (event.translationX / width) * 100)));
      y.set(Math.min(92, Math.max(10, startY.get() + (event.translationY / height) * 100)));
    },
    onDeactivate: () => {
      scheduleOnRN(putDown, x.get(), y.get());
    },
  });

  const place = useAnimatedStyle(() => ({
    transform: [
      { translateX: (x.get() / 100) * width - size / 2 },
      { translateY: (y.get() / 100) * height - size / 2 },
      { rotate: `${turn.get()}deg` },
    ],
  }));

  // React Native's types leave out the web's keyboard events.
  const keys = {
    onKeyDown: (event: { key: string; preventDefault: () => void }) => {
      const step = keySteps[event.key];
      if (!step) return;
      event.preventDefault();
      onPlace(onPage({ x: x.get() + step.x, y: y.get() + step.y }));
    },
  } as unknown as PressableProps;

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.sticker,
          { width: size, height: size },
          (waiting || held) && styles.front,
          place,
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          style={StyleSheet.absoluteFill}
          onPress={() => {
            if (dragged.current) return;
            if (waiting) onPlace(home);
            else if (!still)
              turn.set(
                withSequence(
                  withTiming(tilt - 9, { duration: 120 }),
                  withTiming(tilt + 8, { duration: 160 }),
                  withSpring(tilt),
                ),
              );
          }}
          {...keys}
        >
          <Image
            source={stickerArt[sticker.friend][sticker.gold ? 1 : 0]}
            style={styles.picture}
            contentFit="contain"
            accessible={false}
          />
        </Pressable>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sticker: {
    position: 'absolute',
    top: 0,
    left: 0,
    cursor: 'pointer',
    userSelect: 'none',
    // The soft light that lifts it off the painting.
    backgroundImage:
      'radial-gradient(closest-side, rgba(255,255,255,0.69) 45%, rgba(255,255,255,0) 100%)',
  },
  front: { zIndex: 5 },
  // A mouse would otherwise drag the picture itself, as browsers do, instead of the sticker.
  picture: { ...StyleSheet.absoluteFill, pointerEvents: 'none' },
});
