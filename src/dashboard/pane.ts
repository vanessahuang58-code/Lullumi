import { StyleSheet } from 'react-native';

import { brand } from '@/theme/palette';

/** The dark glass the dashboard's tabs and pills are made of, over its galaxy. */
export const pane = StyleSheet.create({
  glass: {
    borderWidth: 1.5,
    borderColor: brand.silverEdge,
    backgroundImage: brand.nightGlass,
    boxShadow: `0 0 22px ${brand.violetGlow}`,
  },
}).glass;
