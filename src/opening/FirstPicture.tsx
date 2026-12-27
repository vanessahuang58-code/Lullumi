import { StyleSheet } from 'react-native';

import { Image } from '@/ui/Image';

export interface FirstPictureProps {
  readonly source: number;
  readonly fit?: 'fill' | 'cover';
}

/** A picture of the opening's first moment. On the web it's in the page itself: see the .web file. */
export function FirstPicture({ source, fit = 'fill' }: FirstPictureProps) {
  return <Image source={source} style={StyleSheet.absoluteFill} contentFit={fit} />;
}
