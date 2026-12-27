import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { brand } from '@/theme/palette';

import { buttonGlow } from './buttonGlow';

/** A round silver button that turns to what's before or after. */
export function ArrowButton({
  to,
  label,
  disabled = false,
  onPress,
}: {
  readonly to: 'previous' | 'next';
  readonly label: string;
  readonly disabled?: boolean;
  readonly onPress: () => void;
}) {
  return (
    <Pressable
      style={[styles.arrow, disabled ? styles.off : buttonGlow.bright]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      {...a11yState({ disabled })}
    >
      <Text role="body" style={styles.ink}>
        {to === 'previous' ? '‹' : '›'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundImage: brand.silver,
  },
  off: { opacity: 0.35 },
  ink: { color: brand.night, fontSize: 32, lineHeight: 36, fontWeight: 700 },
});
