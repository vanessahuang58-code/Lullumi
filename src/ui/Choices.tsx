import { Stack, Text } from '@reactive/silk-native';
import type { ComponentProps } from 'react';

import { ChoiceChips } from './ChoiceChips';

/** Choice chips under their label, for a grown-up setting. */
export function Choices<V extends string>(props: ComponentProps<typeof ChoiceChips<V>>) {
  return (
    <Stack gap="2">
      <Text role="label">{props.label}</Text>
      <ChoiceChips {...props} />
    </Stack>
  );
}
