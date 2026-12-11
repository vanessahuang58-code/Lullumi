import { Text, Tooltip } from '@reactive/silk-native';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

/** Wraps a control that is not built yet: it stays disabled and says why on hover or tap. */
export function ComingSoon({
  what,
  children,
}: {
  readonly what: string;
  readonly children: ReactNode;
}) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger>
        {children}
        {/* A disabled control's label can still take a tap and swallow it, so a
            clear cover sits on top: every tap reaches the trigger and opens the tooltip. */}
        <View style={StyleSheet.absoluteFill} />
      </Tooltip.Trigger>
      <Tooltip.Content>
        <Text role="bodySm">{what} is coming soon</Text>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}
