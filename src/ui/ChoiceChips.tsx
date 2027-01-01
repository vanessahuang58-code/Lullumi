import { a11yState, Button, Inline } from '@reactive/silk-native';
import { StyleSheet, Text as Words } from 'react-native';

import { brand } from '@/theme/palette';

import { tapSize } from './tapSize';

/** A row of chips where one is picked, like radio buttons; `label` names the group. */
export function ChoiceChips<V extends string | number>({
  label,
  options,
  value,
  size = 'sm',
  onChange,
}: {
  readonly label: string;
  readonly options: readonly {
    readonly value: V;
    readonly text: string;
    readonly disabled?: boolean;
  }[];
  /** The one picked; undefined when none of them fits. */
  readonly value: V | undefined;
  readonly size?: 'sm' | 'lg';
  readonly onChange: (value: V) => void;
}) {
  return (
    <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel={label}>
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.value}
            tone="accent"
            variant={selected ? 'solid' : 'soft'}
            size={size}
            style={[tapSize.least, selected && styles.picked]}
            accessibilityRole="radio"
            {...a11yState({ checked: selected })}
            disabled={option.disabled}
            onPress={() => onChange(option.value)}
          >
            {selected ? <Words style={styles.pickedWords}>{option.text}</Words> : option.text}
          </Button>
        );
      })}
    </Inline>
  );
}

const styles = StyleSheet.create({
  picked: { backgroundImage: brand.spark },
  // Light in dark mode too, where a button's own words are dark.
  pickedWords: { color: brand.moonlight, fontWeight: 700 },
});
