import { StyleSheet } from 'react-native';

import { brand } from '@/theme/palette';

/** The soft white light round the buttons that take you somewhere. */
export const buttonGlow = StyleSheet.create({
  bright: {
    boxShadow: `0 0 0 1.5px ${brand.silverEdge}, 0 0 14px 3px ${brand.silverGlow}, 0 0 28px ${brand.violetGlow}`,
  },
  /** For bedtime books, where the page stays calm and dark. */
  dim: { boxShadow: `0 0 10px 1px ${brand.silverGlowDim}` },
});
