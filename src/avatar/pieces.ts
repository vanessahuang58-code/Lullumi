import boyBackpack from '@/assets/avatar/pieces/boy-backpack.webp';
import boyBackpackBehind from '@/assets/avatar/pieces/boy-backpackBehind.webp';
import boyChain from '@/assets/avatar/pieces/boy-chain.webp';

import type { Kid } from './options';
import piecesJson from './pieces.json';

type Box = readonly [x: number, y: number, w: number, h: number];

/** An accessory painted on a kid and cut off: its picture, and where it sits on that kid. */
export interface Piece {
  readonly source: number;
  readonly box: Box;
  /**
   * Outfits whose hood or collar goes over it, by name. Each has its own frame,
   * in this order, after the plain one.
   */
  readonly under?: readonly string[];
}

/** Each kid's own picture of a painted accessory, by the accessory's frame. */
export const pieces: Readonly<Record<string, Readonly<Partial<Record<Kid, Piece>>>>> = {
  backpack: {
    boy: {
      source: boyBackpack,
      box: piecesJson.backpack.boy as unknown as Box,
      under: piecesJson.backpack.under,
    },
  },
  backpackBehind: {
    boy: { source: boyBackpackBehind, box: piecesJson.backpackBehind.boy as unknown as Box },
  },
  chain: { boy: { source: boyChain, box: piecesJson.chain.boy as unknown as Box } },
};
