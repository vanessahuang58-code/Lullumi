import { Spinner } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

/**
 * A centred spinner, with an optional caption, while a page loads. The layout
 * check waits for it to go before it measures the page.
 */
export function Waiting({ children }: { readonly children?: ReactNode }) {
  return (
    <View style={styles.waiting} testID="waiting">
      <Spinner size="lg" />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  waiting: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
});
