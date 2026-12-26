import { Heading, type HeadingProps } from '@reactive/silk-native';
import { Platform, StyleSheet, type TextStyle } from 'react-native';

import { brand } from '@/theme/palette';

/** A title in the storybook lettering, lit softly from behind like a lantern in the galaxy. */
export function GlowHeading({ style, ...rest }: HeadingProps) {
  return <Heading {...rest} style={[styles.glow, style]} />;
}

const styles = StyleSheet.create({
  glow: Platform.select<TextStyle & { textShadow?: string }>({
    // Close and warm, then wide and violet.
    web: {
      textShadow: `0 0 6px ${brand.honeyGlow}, 0 0 22px ${brand.honeyGlow}, 0 0 44px ${brand.violetGlow}`,
    },
    // Phones draw one shadow.
    default: {
      textShadowColor: brand.honeyGlow,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 12,
    },
  }),
});
