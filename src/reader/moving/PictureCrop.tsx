import { Image } from 'expo-image';

import type { Picture } from '../books';

import type { Box } from './types';

/**
 * One part of a picture, filling the box it is in, which must hide what runs past
 * its edges. The crop and the picture's size can be in any one unit.
 */
export function PictureCrop({
  picture,
  size: [wide, high],
  crop: [left, top, width, height],
}: {
  readonly picture: Picture;
  readonly size: readonly [width: number, height: number];
  readonly crop: Box;
}) {
  return (
    <Image
      source={picture}
      style={{
        position: 'absolute',
        left: `${(-left / width) * 100}%`,
        top: `${(-top / height) * 100}%`,
        width: `${(wide / width) * 100}%`,
        height: `${(high / height) * 100}%`,
      }}
      contentFit="fill"
      // Many crops show the same picture: on iPhone, this lets them share one copy in memory.
      allowDownscaling={false}
      cachePolicy="memory-disk"
      accessible={false}
    />
  );
}
