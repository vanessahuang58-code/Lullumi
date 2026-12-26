import { a11yState, Button, Inline } from '@reactive/silk-native';

import { tapSize } from './tapSize';

/** A row of chips where one is picked, like radio buttons; `label` names the group. */
export function ChoiceChips<V extends string | number>({
  label,
  options,
  value,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly {
    readonly value: V;
    readonly text: string;
    readonly disabled?: boolean;
  }[];
  readonly value: V;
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
            size="sm"
            style={tapSize.least}
            accessibilityRole="radio"
            {...a11yState({ checked: selected })}
            disabled={option.disabled}
            onPress={() => onChange(option.value)}
          >
            {option.text}
          </Button>
        );
      })}
    </Inline>
  );
}
