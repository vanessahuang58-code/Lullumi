import { Image as ExpoImage, type ImageProps } from 'expo-image';

/**
 * A picture. One without an `accessibilityLabel` is decoration: a screen reader
 * passes over it, where a bare image would have its file's name read out.
 */
export function Image({ accessibilityLabel = '', ...props }: ImageProps) {
  return <ExpoImage accessibilityLabel={accessibilityLabel} {...props} />;
}
