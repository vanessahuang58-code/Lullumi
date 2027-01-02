import { Stack } from '@reactive/silk-native';

import { ChoiceChips } from './ChoiceChips';
import { SettingLabel } from './InfoTip';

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
  /** The one picked; undefined when none of them fits. */
  readonly value: V | undefined;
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
