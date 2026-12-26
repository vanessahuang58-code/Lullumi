import { Heading, type HeadingProps } from '@reactive/silk-native';
import { Platform, StyleSheet, type TextStyle } from 'react-native';

import { brand } from '@/theme/palette';

/** A title in the storybook lettering, lit softly from behind like the moon through mist. */
export function GlowHeading({ style, ...rest }: HeadingProps) {
  return <Heading {...rest} style={[glow, style]} />;
}

/** The light alone, for titles set another way. */
export const { glow } = StyleSheet.create({
  glow: Platform.select<TextStyle & { textShadow?: string }>({
    // Close and white, then wide and violet.
    web: {
      textShadow: `0 0 6px ${brand.silverGlow}, 0 0 22px ${brand.silverGlow}, 0 0 44px ${brand.violetGlow}`,
    },
    // Phones draw one shadow.
    default: {
      textShadowColor: brand.silverGlow,
      textShadowOffset: { width: 0, height: 0 },
      textShadowRadius: 12,
    },
  }),
});
