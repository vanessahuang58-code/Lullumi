import { Input, Stack, Text } from '@reactive/silk-native';
import { useId } from 'react';

import { tellAGrownUp, TuckedAway } from './KindNotes';
import type { useKindWords } from './useKindWords';

/** The box for a hero's name, with Lumi's words when what is typed isn't kind or may be a worry. */
export function NameBox({
  label,
  name,
  kindWords,
  placeholder,
  maxLength,
}: {
  readonly label: string;
  readonly name: string;
  readonly kindWords: ReturnType<typeof useKindWords>;
  readonly placeholder: string;
  readonly maxLength: number;
}) {
  const id = useId();
  return (
    <Stack gap="2">
      <Text role="label" nativeID={id}>
        {label}
      </Text>
      <Input
        size="lg"
        value={name}
        onChangeText={kindWords.change}
        placeholder={placeholder}
        accessibilityLabelledBy={id}
        autoComplete="off"
        maxLength={maxLength}
      />
      {kindWords.worry === undefined ? null : (
        <Text role="body" testID="worry">
          💛 {tellAGrownUp}
        </Text>
      )}
      {kindWords.tuckedAway ? <TuckedAway /> : null}
    </Stack>
  );
}
