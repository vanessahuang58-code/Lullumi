import { Text, Tooltip } from '@reactive/silk-native';
import { StyleSheet } from 'react-native';

import { reward } from '@/theme/palette';

/**
 * A small star that shows a warning or other small print on hover or tap, so the page keeps
 * few words. Not for what a grown-up must read before agreeing to something: that stays in view.
 */
export function SmallPrint({
  label,
  children,
}: {
  /** What it is about, for screen readers: "About: your voice". */
  readonly label: string;
  readonly children: string;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        accessible
        accessibilityRole="button"
        accessibilityLabel={label}
        style={styles.star}
      >
        <Text role="body" accessible={false}>
          ⭐
        </Text>
      </Tooltip.Trigger>
      <Tooltip.Content>
        <Text role="bodySm" style={styles.words}>
          {children}
        </Text>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}

const styles = StyleSheet.create({
  star: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1.5,
    borderColor: reward.star,
    alignItems: 'center',
    justifyContent: 'center',
  },
  words: { maxWidth: 280 },
});
