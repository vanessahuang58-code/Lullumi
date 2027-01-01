import { StyleSheet, View } from 'react-native';

import { modeColors } from '@/theme/palette';

import { useTimeOfDay } from './useMode';

/** Last in a page painted for the day, it turns its light down to a bedtime blue at night. */
export function NightVeil() {
  const { mode } = useTimeOfDay();
  return mode === 'night' ? (
    <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.veil]} />
  ) : null;
}

const styles = StyleSheet.create({
  veil: { backgroundColor: modeColors.nightVeil, mixBlendMode: 'multiply' },
});
