import { Spinner, Surface, Text } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { StarTap, type StarTapProps } from './StarTap';

/** A spinner with a short line, while a page gets ready, and a game when that takes a while. */
export function Waiting({ text, now }: StarTapProps) {
  return (
    // On its own surface: it can fill the screen, where the sky would make its words hard to read.
    // The layout check waits for this to go before it measures the page.
    <Surface elevation="flat" radius="none" style={styles.waiting} testID="waiting">
      <Spinner size="lg" />
      <Text role="bodySm" tone="secondary">
        {text}
      </Text>
      <StarTap text={text} now={now} />
    </Surface>
  );
}

const styles = StyleSheet.create({
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
