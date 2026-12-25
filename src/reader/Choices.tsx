import { a11yState, Button, Inline, Stack, Text } from '@reactive/silk-native';

/** A row of buttons that picks one value, for a grown-up setting. */
export function Choices<V extends string>({
  label,
  options,
  value,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  readonly options: readonly {
    readonly value: V;
    readonly text: string;
    readonly disabled?: boolean;
  }[];
  readonly value: V;
  readonly disabled?: boolean;
  readonly onChange: (value: V) => void;
}) {
  return (
    <Stack gap="2">
      <Text role="label">{label}</Text>
      <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Button
              key={option.value}
              tone="accent"
              variant={selected ? 'solid' : 'soft'}
              size="sm"
              disabled={disabled || option.disabled === true}
              accessibilityRole="radio"
              {...a11yState({ checked: selected })}
              onPress={() => onChange(option.value)}
            >
              {option.text}
            </Button>
          );
        })}
      </Inline>
    </Stack>
  );
}
