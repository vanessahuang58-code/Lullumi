import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

/** Each letter's hop and tilt, over and over: enough to look playful, still easy to read. */
const hops = [
  { y: 1, turn: -3 },
  { y: -2, turn: 2 },
  { y: 1, turn: 2 },
  { y: -1, turn: -3 },
  { y: 1, turn: 2 },
] as const;

/** A heading whose letters bob up and down like they're dancing. It reads out as plain words. */
export function BouncyHeading({
  children,
  level,
  letter,
  style,
}: {
  readonly children: string;
  readonly level: 2 | 3;
  /** Draws one letter in the heading's own lettering. */
  readonly letter: (letter: string) => ReactNode;
  readonly style?: ViewStyle;
}) {
  let count = 0;
  return (
    <View
      role="heading"
      aria-level={level}
      aria-label={children}
      testID="bouncy-heading"
      style={[styles.words, style]}
    >
      {children.split(' ').map((word, at) => (
        <View
          key={at}
          style={styles.word}
          aria-hidden
          importantForAccessibility="no-hide-descendants"
        >
          {Array.from(word, (char, i) => {
            const { y, turn } = hops[count++ % hops.length]!;
            return (
              <View key={i} style={{ transform: [{ translateY: y }, { rotate: `${turn}deg` }] }}>
                {letter(char)}
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  words: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 7 },
  word: { flexDirection: 'row' },
});
