import { Platform, StyleSheet, type TextStyle } from 'react-native';

import { reward } from '@/theme/palette';

/** A page's title right on a bright painting: white, with a deep edge so it stays easy to read. */
export const { paintedTitle } = StyleSheet.create({
  paintedTitle: {
    flexShrink: 1,
    color: reward.light,
    ...Platform.select<TextStyle & { textShadow?: string }>({
      web: {
        textShadow: [3, 5, 8, 18].map((blur) => `0 0 ${blur}px ${reward.titleEdge}`).join(', '),
      },
      // Phones draw one shadow.
      default: {
        textShadowColor: reward.titleEdge,
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
      },
    }),
  },
});
