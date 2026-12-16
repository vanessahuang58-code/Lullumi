import { Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { brand } from '@/theme/palette';

/**
 * A round, glowing sticker from a story (a door, a cupcake, a kite) that sits
 * in the corner of a cover that is only its genre's soft scene, so books on
 * one shelf row tell apart until their own pages are painted.
 */
export function Sticker({ glyph, size }: { readonly glyph: string; readonly size: 'sm' | 'lg' }) {
  return (
    <View pointerEvents="none" style={[styles.badge, size === 'lg' ? styles.lg : styles.sm]}>
      <Text
        role="headingXl"
        accessible={false}
        style={size === 'lg' ? styles.glyphLg : styles.glyphSm}
      >
        {glyph}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    // Moonlight cream at 85%.
    backgroundColor: `${brand.moonlight}d9`,
    boxShadow: `0 0 18px 4px ${brand.starGlow}`,
  },
  sm: { right: 10, bottom: 10, width: 52, height: 52, borderRadius: 26 },
  lg: { right: 18, bottom: 18, width: 92, height: 92, borderRadius: 46 },
  glyphSm: { fontSize: 28, lineHeight: 34 },
  glyphLg: { fontSize: 52, lineHeight: 62 },
});
