import { Asset } from 'expo-asset';

import type { FirstPictureProps } from './FirstPicture';

/**
 * Fills its parent with a picture that shows before the app's scripts have loaded. The usual
 * `Image` leaves its place empty in the exported page. It's unpacked before it's painted: Safari
 * otherwise leaves the place of a big picture empty meanwhile, half a second for a film's sheet.
 */
export function FirstPicture({ source, fit = 'fill', onLoad }: FirstPictureProps) {
  return (
    <img
      src={Asset.fromModule(source).uri}
      alt=""
      draggable={false}
      fetchPriority="high"
      decoding="sync"
      onLoad={onLoad}
      onError={onLoad}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit }}
    />
  );
}
