import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewProps } from 'react-native';

import { brand } from '@/theme/palette';

/** A picture beside what goes with it, or above it on a phone. */
export function TwoSides({
  picture,
  children,
  ...props
}: Omit<ViewProps, 'style'> & {
  readonly picture: ReactNode;
  readonly children: ReactNode;
}) {
  return (
    <View {...props} style={styles.sides}>
      <View style={styles.pictureSide}>
        <View style={styles.picture}>{picture}</View>
      </View>
      <View style={styles.words}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  sides: { flexDirection: 'row', flexWrap: 'wrap', gap: 32, alignItems: 'flex-start' },
  pictureSide: { flexGrow: 1, flexShrink: 1, flexBasis: 280, alignItems: 'center' },
  picture: {
    width: '100%',
    maxWidth: 460,
    borderRadius: 28,
    boxShadow: `0 0 0 1px ${brand.silverEdge}, 0 0 44px ${brand.silverGlowDim}`,
  },
  words: { flexGrow: 1, flexShrink: 1, flexBasis: 300, gap: 20 },
});
