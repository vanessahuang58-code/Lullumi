import { StyleSheet } from 'react-native';

import { Image } from '@/ui/Image';

export interface FirstPictureProps {
  readonly source: number;
  readonly fit?: 'fill' | 'cover';
  /** Called when it has loaded, or can't. */
  readonly onLoad?: () => void;
}

/** A picture that must be there from its first moment on. The web has its own: see the .web file. */
export function FirstPicture({ source, fit = 'fill', onLoad }: FirstPictureProps) {
  return (
    <Image
      source={source}
      style={StyleSheet.absoluteFill}
      contentFit={fit}
      onLoad={onLoad}
      onError={onLoad}
    />
  );
}
