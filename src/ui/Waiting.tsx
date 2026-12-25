import { Spinner, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

/** A spinner with a short line, while a page gets ready. */
export function Waiting({ text }: { readonly text: string }) {
  return (
    // The layout check waits for this to go before it measures the page.
    <View style={styles.waiting} testID="waiting">
      <Spinner size="lg" />
      <Text role="bodySm" tone="secondary">
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
