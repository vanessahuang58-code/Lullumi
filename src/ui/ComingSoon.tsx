import { Text, Tooltip } from '@reactive/silk-native';
import type { ReactNode } from 'react';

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
      <Tooltip.Trigger>{children}</Tooltip.Trigger>
      <Tooltip.Content>
        <Text role="bodySm">{what} is coming soon</Text>
      </Tooltip.Content>
    </Tooltip.Root>
  );
}
