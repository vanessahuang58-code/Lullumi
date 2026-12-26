import boyChain from '@/assets/avatar/pieces/boy-chain.webp';

import type { Kid } from './options';
import piecesJson from './pieces.json';

type Box = readonly [x: number, y: number, w: number, h: number];

/** An accessory painted on a kid and cut off: its picture, and where it sits on that kid. */
export interface Piece {
  readonly source: number;
  readonly box: Box;
}

/** Each kid's own picture of a painted accessory, by the accessory's frame. */
export const pieces: Readonly<Record<string, Readonly<Partial<Record<Kid, Piece>>>>> = {
  chain: { boy: { source: boyChain, box: piecesJson.chain.boy as unknown as Box } },
};
