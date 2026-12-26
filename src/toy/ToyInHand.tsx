import { useSuspense } from '@data-client/react';
import { Suspense, type ReactNode } from 'react';

import type { Kid } from '@/avatar/options';
import { Image } from '@/ui/Image';

import { getFavoriteToy, type ToyValues } from './toy';

/** How the toy goes with each kid, on the kid's own painting. */
const places: Readonly<
  Record<
    Kid,
    {
      /** The middle of the free hand, on the picture's right; the other one carries a bag. */
      readonly hand: readonly [x: number, y: number];
      /** The largest the toy shows. */
      readonly most: { readonly w: number; readonly h: number };
      /** Where its feet go beside the kid's shoes, when the hands are in pockets. */
      readonly ground: readonly [left: number, bottom: number];
    }
  >
> = {
  girl: { hand: [286, 346], most: { w: 96, h: 122 }, ground: [292, 556] },
  boy: { hand: [300, 462], most: { w: 122, h: 156 }, ground: [312, 712] },
};

/** How far past the right of each kid's own painting the toy can reach. */
export const toyRoom: Readonly<Record<Kid, number>> = { girl: 54, boy: 82 };

/**
 * The child's favorite toy in their character's free hand, or standing beside
 * them when both hands are in pockets. `fingers` is the hand, drawn again over
 * the toy so that it holds it.
 */
export function ToyInHand({
  kid,
  pocket = false,
  fingers,
}: {
  readonly kid: Kid;
  readonly pocket?: boolean;
  readonly fingers: ReactNode;
}) {
  // Loads on its own, so the kid never blinks out while the toy comes in.
  return (
    <Suspense fallback={null}>
      <Carried kid={kid} pocket={pocket} fingers={fingers} />
    </Suspense>
  );
}

function Carried({
  kid,
  pocket,
  fingers,
}: {
  readonly kid: Kid;
  readonly pocket: boolean;
  readonly fingers: ReactNode;
}) {
  const { toy } = useSuspense(getFavoriteToy);
  if (!toy) return null;
  const { hand, most, ground } = places[kid];
  const scale = Math.min(most.w / toy.width, most.h / toy.height);
  const [w, h] = [toy.width * scale, toy.height * scale];
  const [left, top] = pocket
    ? [ground[0], ground[1] - h]
    : [hand[0] - toy.hold[0] * w, hand[1] - toy.hold[1] * h];
  return (
    <>
      <ToyPicture toy={toy} box={[left, top, w, h]} />
      {pocket ? null : fingers}
    </>
  );
}

/** The painted toy, filling `box`: its left, top, width and height. */
export function ToyPicture({
  toy,
  box: [left, top, width, height],
}: {
  readonly toy: ToyValues;
  readonly box: readonly [number, number, number, number];
}) {
  return (
    <Image
      source={{ uri: toy.picture }}
      contentFit="fill"
      accessible={false}
      style={{ position: 'absolute', left, top, width, height }}
    />
  );
}
