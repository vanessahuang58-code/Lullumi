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
  worryText = tellAGrownUp,
  tuckedAwayText,
}: {
  readonly label: string;
  readonly name: string;
  readonly kindWords: ReturnType<typeof useKindWords>;
  readonly placeholder: string;
  readonly maxLength: number;
  /** The kind note for a worrying name, where the page isn't in English. */
  readonly worryText?: string;
  /** Lumi's word for an unkind name, where the page isn't in English. */
  readonly tuckedAwayText?: string;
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
          💛 {worryText}
        </Text>
      )}
      {kindWords.tuckedAway ? <TuckedAway text={tuckedAwayText} /> : null}
    </Stack>
  );
}
