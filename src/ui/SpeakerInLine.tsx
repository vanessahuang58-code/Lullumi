import { Pressable, useTheme } from '@reactive/silk-native';
import { StyleSheet, Text } from 'react-native';

import { buttonGlow } from './buttonGlow';

/** A round speaker button that stands in a line of text, before the first word it reads. */
export function SpeakerInLine({
  label,
  on = false,
  dim = false,
  onPress,
}: {
  readonly label: string;
  /** The voice is reading, so a tap stops it. */
  readonly on?: boolean;
  /** For bedtime books, where the page stays calm and dark. */
  readonly dim?: boolean;
  readonly onPress: () => void;
}) {
  const { accent } = useTheme().theme.semantic.color.tones;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.round,
        { backgroundColor: accent.solid },
        dim ? buttonGlow.dim : buttonGlow.bright,
        pressed && styles.pressed,
      ]}
    >
      <Text accessible={false} style={styles.icon}>
        {on ? '⏹️' : '🔊'}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  round: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center',
    // Only the web can set it level with the words; phones stand it on their line.
    verticalAlign: 'middle',
  } as object,
  icon: { fontSize: 22, lineHeight: 28 },
  pressed: { transform: [{ scale: 0.94 }] },
});
