import { a11yState, Button, Inline, Stack } from '@reactive/silk-native';

import { SettingLabel } from '@/ui/InfoTip';

/** A row of buttons that picks one value, for a grown-up setting. */
export function Choices<V extends string>({
  label,
  about,
  options,
  value,
  disabled = false,
  onChange,
}: {
  readonly label: string;
  /** What the setting does, behind an ⓘ beside its name. */
  readonly about?: string;
  readonly options: readonly { readonly value: V; readonly text: string }[];
  readonly value: V;
  readonly disabled?: boolean;
  readonly onChange: (value: V) => void;
}) {
  return (
    <Stack gap="2">
      <SettingLabel label={label} about={about} />
      <Inline gap="2" wrap="wrap" accessibilityRole="radiogroup" accessibilityLabel={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Button
              key={option.value}
              tone="accent"
              variant={selected ? 'solid' : 'soft'}
              size="sm"
              disabled={disabled}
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
