import { Stack } from '@reactive/silk-native';

import { ChoiceChips } from '@/ui/ChoiceChips';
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
      <SettingLabel label={label} about={about} />
      <ChoiceChips
        label={label}
        options={options.map((option) => ({ ...option, disabled: disabled || option.disabled }))}
        value={value}
        onChange={onChange}
      />
    </Stack>
  );
}
