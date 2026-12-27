import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Image } from './Image';

/** The shape of the two pictures of Lullumi's world. */
export const windowRatio = 2.2;

/** A wide window onto Lullumi's world: layers that together are one picture, described by `label`. */
export function WorldWindow({
  label,
  testID,
  children,
}: {
  readonly label: string;
  readonly testID: string;
  readonly children: ReactNode;
}) {
  return (
    <View style={styles.window} accessible role="img" aria-label={label} testID={testID}>
      {children}
    </View>
  );
}

/** One picture of a window, filling its parent. */
export function Layer({ source }: { readonly source: number }) {
  return (
    <Image
      source={source}
      style={StyleSheet.absoluteFill}
      contentFit="cover"
      accessible={false}
      alt=""
    />
  );
}

/** Where a cut-out goes in a `scene`, both measured in the picture they come from. */
export const placeIn =
  (scene: { left: number; top: number; width: number; height: number }) =>
  (left: number, top: number, width: number, height: number) =>
    ({
      position: 'absolute',
      left: `${((left - scene.left) / scene.width) * 100}%`,
      top: `${((top - scene.top) / scene.height) * 100}%`,
      width: `${(width / scene.width) * 100}%`,
      height: `${(height / scene.height) * 100}%`,
    }) as const;

/** Moves there and back for good, gently. */
export const sway = {
  animationDirection: 'alternate',
  animationIterationCount: 'infinite',
  animationTimingFunction: 'ease-in-out',
} as const;

const styles = StyleSheet.create({
  window: { width: '100%', aspectRatio: windowRatio, borderRadius: 20, overflow: 'hidden' },
});
