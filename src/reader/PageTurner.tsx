import { useReducedMotion } from '@reactive/silk-native';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import { turnMs } from './OpenBook';
import { StepStanding } from './shownStep';

/** A finger that goes this far sideways, and mostly sideways, turns the page. */
const swipeFrom = 48;

/** How many steps before and after the one showing wait out of sight. */
const ready = 2;

/** A step on its way: the page between it and the step at `other` is turning over. */
export interface Turn {
  readonly other: number;
  /** Away to the left for the next step, back to the right for the one before. */
  readonly to: 'left' | 'right';
}

/**
 * A book's steps, one showing at a time, which a sideways swipe turns too.
 * While a page turns, both steps show, the earlier one on top with its page
 * going over. Silk's `Pager` slides its pages past instead, so it isn't used here.
 * The nearest others wait out of sight, so their pictures are there at once; the
 * rest aren't drawn, which keeps a long book light on a phone.
 */
export function PageTurner({
  current,
  count,
  hasPage,
  onTurn,
  children,
}: {
  readonly current: number;
  readonly count: number;
  /** Whether a step is a page of the book, which can turn over. */
  readonly hasPage: (step: number) => boolean;
  /** A swipe asks for this step. */
  readonly onTurn: (step: number) => void;
  /** Draws a step; `turn` is set on the one whose page is turning. */
  readonly children: (step: number, turn: Turn | undefined) => ReactNode;
}) {
  const still = useReducedMotion();
  /** The step showing, and the one it was turned from until that page has landed. */
  const [turned, setTurned] = useState<{ at: number; from?: number }>({ at: current });
  if (turned.at !== current) {
    const turns = !still && hasPage(turned.at) && hasPage(current);
    setTurned({ at: current, ...(turns && { from: turned.at }) });
  }
  const { from } = turned;
  useEffect(() => {
    if (from === undefined) return;
    const timer = setTimeout(() => setTurned({ at: current }), turnMs);
    return () => clearTimeout(timer);
  }, [from, current]);

  const touch = useRef<{ x: number; y: number }>(undefined);
  const start = ({ nativeEvent: { touches, changedTouches } }: GestureResponderEvent) => {
    const [finger] = changedTouches;
    // Two fingers zoom.
    touch.current = finger && touches.length < 2 ? { x: finger.pageX, y: finger.pageY } : undefined;
  };
  const end = ({ nativeEvent: { changedTouches } }: GestureResponderEvent) => {
    const [finger] = changedTouches;
    if (!touch.current || !finger) return;
    const across = finger.pageX - touch.current.x;
    const down = finger.pageY - touch.current.y;
    touch.current = undefined;
    if (Math.abs(across) < swipeFrom || Math.abs(across) < 2 * Math.abs(down)) return;
    const to = current + (across < 0 ? 1 : -1);
    if (to >= 0 && to < count) onTurn(to);
  };

  const top = from === undefined ? undefined : Math.min(from, current);
  return (
    <View
      style={styles.fill}
      onTouchStart={start}
      onTouchEnd={end}
      onTouchCancel={() => {
        touch.current = undefined;
      }}
    >
      {Array.from({ length: count }, (_, at) => {
        const shown = at === current;
        if (Math.abs(at - current) > ready && at !== from) return null;
        return (
          <View
            key={at}
            aria-hidden={!shown}
            // React Native's types lack `inert`; on the web it keeps focus off hidden steps.
            {...({ inert: !shown } as object)}
            style={[
              StyleSheet.absoluteFill,
              !shown && at !== from && styles.away,
              at === top && styles.top,
            ]}
          >
            <StepStanding value={shown ? 'shown' : at === from ? 'leaving' : 'away'}>
              {children(
                at,
                at === top
                  ? {
                      other: top === from ? current : from!,
                      to: top === from ? 'left' : 'right',
                    }
                  : undefined,
              )}
            </StepStanding>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, overflow: 'hidden' },
  // Not `display: none`: a browser puts off loading the pictures in that.
  away: { opacity: 0, pointerEvents: 'none' },
  top: { zIndex: 1 },
});
