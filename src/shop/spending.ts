import { useReducedMotion } from '@reactive/silk-native';
import { useEffect, useState } from 'react';

/** How long one star flies, and how soon the next one follows, in ms. */
export const flight = { time: 420, gap: 55, most: 16 } as const;

/** How many stars fly for a price: one each, but only a stream of them for a high one. */
export const flyingStars = (price: number) => Math.min(price, flight.most);

/** When the last star lands. */
const landedBy = (price: number) => flight.time + flight.gap * (flyingStars(price) - 1);

/** What is left to pay so long after the first star left, down to zero with the last. */
export function leftToPay(price: number, elapsed: number): number {
  const stars = flyingStars(price);
  const landed = Math.max(0, (elapsed - flight.time) / flight.gap + 1) / stars;
  return price - Math.floor(price * Math.min(1, landed) + 1e-6);
}

/** A moment to see the zero before the thing is theirs. */
const rest = 350;

/**
 * Counts a price down to zero as its stars land, from when it is `paid`.
 * With less motion no star flies, so the count starts right away.
 */
export function useSpending(price: number, paid: boolean) {
  const still = useReducedMotion();
  const [elapsed, setElapsed] = useState(0);
  const end = landedBy(price) + rest;
  useEffect(() => {
    if (!paid) return undefined;
    const start = performance.now() - (still ? flight.time : 0);
    let frame = 0;
    const tick = () => {
      const now = performance.now() - start;
      setElapsed(now);
      if (now < end) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paid, still, end]);
  return { left: paid ? leftToPay(price, elapsed) : price, done: paid && elapsed >= end };
}
