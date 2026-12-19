import { quirks } from './quirks';
import { shapes } from './shapes';
import { twists } from './twists';
import type { Shape, Skeleton, Trouble, Twist } from './types';

export { quirks, shapes, twists };
export type * from './types';

/**
 * How well a twist suits a shape: 2 when it suits the shape's main kind of
 * trouble, plus 1 for each other kind they share. A twist for 'any' trouble
 * suits every shape.
 */
export function fitScore(shape: Shape, twist: Twist): number {
  if (twist.fits.includes('any')) return 2;
  const [main, ...others] = shape.troubles;
  return (twist.fits.includes(main!) ? 2 : 0) + others.filter((t) => twist.fits.includes(t)).length;
}

/**
 * Whether a twist suits any of a plot's kinds of trouble, and the plot has
 * what the twist's page talks about (`needs`).
 */
export function twistSuits(twist: Twist, troubles: readonly Trouble[]): boolean {
  if (twist.needs && !twist.needs.some((t) => troubles.includes(t))) return false;
  return twist.fits.includes('any') || twist.fits.some((t) => troubles.includes(t as Trouble));
}

/**
 * Whether a shape is about one of a plot's kinds of trouble: its main one when
 * its pages are only about that (`mainOnly`), otherwise any of them.
 */
export function shapeSuits(shape: Shape, troubles: readonly Trouble[]): boolean {
  const about = shape.mainOnly ? shape.troubles.slice(0, 1) : shape.troubles;
  return about.some((t) => troubles.includes(t));
}

/** Every story skeleton: each shape with each twist that suits it well. No two share both. */
export const skeletons: readonly Skeleton[] = shapes.flatMap((shape) =>
  twists
    .filter((twist) => fitScore(shape, twist) >= 2)
    .map((twist) => ({ id: `${shape.id}--${twist.id}`, shape, twist })),
);

/** The skeletons whose pages read well inside any plot they suit: the ones the Story mixer uses. */
export const mixerSkeletons: readonly Skeleton[] = skeletons.filter(
  (s) => s.shape.anyPlot && s.twist.anyPlot,
);
