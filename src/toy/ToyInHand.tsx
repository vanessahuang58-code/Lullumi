import { useSuspense } from '@data-client/react';
import { Suspense } from 'react';

import type { Kid } from '@/avatar/options';
import { Image } from '@/ui/Image';

import { getToyBox, type ToyValues } from './toy';

/** How the toy goes in each kid's closed hand, on the kid's own painting. */
const places: Readonly<
  Record<
    Kid,
    {
      /** Between the palm and the fingertips, where the toy's edge goes. */
      readonly grip: readonly [x: number, y: number];
      /** The largest the toy shows. */
      readonly most: { readonly w: number; readonly h: number };
    }
  >
> = {
  girl: { grip: [142, 352], most: { w: 110, h: 138 } },
  boy: { grip: [74, 490], most: { w: 140, h: 176 } },
};

/** The toy the child picked, to go under the fingers of their character's closed hand. */
export function ToyInHand({ kid }: { readonly kid: Kid }) {
  // Loads on its own, so the kid never blinks out while the toy comes in.
  return (
    <Suspense fallback={null}>
      <Carried kid={kid} />
    </Suspense>
  );
}

function Carried({ kid }: { readonly kid: Kid }) {
  const { toys, held } = useSuspense(getToyBox);
  const toy = toys[held];
  if (!toy) return null;
  const { grip, most } = places[kid];
  const scale = Math.min(most.w / toy.width, most.h / toy.height);
  const [w, h] = [toy.width * scale, toy.height * scale];
  return (
    <ToyPicture toy={toy} box={[grip[0] - toy.hold[0] * w, grip[1] - toy.hold[1] * h, w, h]} />
  );
}

/** The painted toy, filling `box`: its left, top, width and height. */
export function ToyPicture({
  toy,
  box: [left, top, width, height],
}: {
  readonly toy: Pick<ToyValues, 'picture'>;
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
