import { a11yState, Text, useTheme } from '@reactive/silk-native';
import { Pressable, StyleSheet, View } from 'react-native';

import { bookTab, schemeSurfaces } from '@/theme/palette';

/** The ways to start a book, each with its own color. */
export type BookTab = keyof typeof bookTab;

const tabs: readonly { readonly value: BookTab; readonly icon: string; readonly text: string }[] = [
  { value: 'story', icon: '✨', text: 'Made-up story' },
  { value: 'starter', icon: '💡', text: 'Story starter' },
  { value: 'true', icon: '🔎', text: 'True book' },
];

/** The story maker's three tabs, side by side on a phone too. */
export function BookTabs({
  value,
  onChange,
}: {
  readonly value: BookTab;
  readonly onChange: (tab: BookTab) => void;
}) {
  const { textPrimary } = schemeSurfaces[useTheme().theme.colorScheme];
  return (
    <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel="Kind of book">
      {tabs.map((tab) => {
        const selected = tab.value === value;
        const color = bookTab[tab.value];
        return (
          <Pressable
            key={tab.value}
            accessibilityRole="radio"
            accessibilityLabel={tab.text}
            {...a11yState({ checked: selected })}
            onPress={() => selected || onChange(tab.value)}
            style={[
              styles.tab,
              { borderColor: color.picked, backgroundColor: selected ? color.picked : color.rest },
            ]}
          >
            <Text role="heading" accessible={false}>
              {tab.icon}
            </Text>
            <Text
              role="label"
              style={[styles.words, { color: selected ? color.words : textPrimary }]}
            >
              {tab.text}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 10, maxWidth: 560 },
  tab: {
    flex: 1,
    minHeight: 72,
    paddingVertical: 10,
    paddingHorizontal: 4,
    gap: 4,
    borderWidth: 2,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  words: { fontWeight: '700', textAlign: 'center' },
});
