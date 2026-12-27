import { Asset } from 'expo-asset';

import type { FirstPictureProps } from './FirstPicture';

/**
 * Fills its parent with a picture that shows before the app's scripts have loaded. The usual
 * `Image` leaves its place empty in the exported page.
 */
export function FirstPicture({ source, fit = 'fill' }: FirstPictureProps) {
  return (
    <img
      src={Asset.fromModule(source).uri}
      alt=""
      draggable={false}
      fetchPriority="high"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: fit }}
    />
  );
}
