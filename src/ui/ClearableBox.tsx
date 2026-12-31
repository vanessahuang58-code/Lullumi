import { Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

/** Room to leave at the right of the text box, so the words stay clear of the X. */
export const clearRoom = 56;

/** A text box with an X in its corner that empties it in one tap, once there is something in it. */
export function ClearableBox({
  label,
  filled,
  onClear,
  children,
}: {
  /** What the X does, for screen readers: "Clear my idea". */
  readonly label: string;
  readonly filled: boolean;
  readonly onClear: () => void;
  readonly children: ReactNode;
}) {
  return (
    <View>
      {children}
      {filled ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={label}
          onPress={onClear}
          style={styles.corner}
        >
          <View style={styles.circle}>
            <Text style={styles.x} accessible={false}>
              ✕
            </Text>
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  corner: {
    position: 'absolute',
    top: 0,
    right: 4,
    width: 52,
    height: 52,
    // Halfway down a box of one line.
    maxHeight: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(140, 126, 255, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  x: { fontSize: 16, lineHeight: 20, fontWeight: '700' },
});
