import { a11yState, Pressable, Text } from '@reactive/silk-native';
import { StyleSheet, View } from 'react-native';

import { playful, reward, schemeSurfaces } from '@/theme/palette';

/** A row of big round tabs, one of them picked. */
export function PillTabs({
  label,
  names,
  picked,
  onPick,
}: {
  /** What the tabs are, for screen readers. */
  readonly label: string;
  readonly names: readonly string[];
  readonly picked: number;
  readonly onPick: (tab: number) => void;
}) {
  return (
    <View style={styles.tabs} role="tablist" aria-label={label}>
      {names.map((name, i) => {
        const on = i === picked;
        return (
          <Pressable
            key={name}
            accessibilityRole="tab"
            {...a11yState({ selected: on })}
            onPress={() => onPick(i)}
            style={[styles.tab, on && styles.tabOn]}
          >
            <Text style={[styles.tabText, on && styles.light]}>{name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    gap: 6,
    padding: 5,
    borderRadius: 30,
    backgroundColor: reward.lightPanel,
  },
  tab: {
    flex: 1,
    minHeight: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabOn: { backgroundColor: reward.picked },
  tabText: {
    fontFamily: playful,
    fontSize: 17,
    lineHeight: 20,
    textAlign: 'center',
    color: schemeSurfaces.light.textPrimary,
  },
  light: { color: reward.light },
});
