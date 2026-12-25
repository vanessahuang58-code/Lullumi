import { Stack, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { Glass } from './Glass';
import { GlowHeading } from './GlowHeading';
import { SkyPage } from './Page';

/** A page that says why there's nothing to show right now, and what to do instead. */
export function Notice({
  heading,
  text,
  children,
}: {
  readonly heading: string;
  readonly text: string;
  readonly children: ReactNode;
}) {
  return (
    <SkyPage>
      <Glass>
        <Stack gap="4" align="center">
          <GlowHeading level="1" size="lg">
            {heading}
          </GlowHeading>
          <Text role="body" tone="secondary">
            {text}
          </Text>
          {children}
        </Stack>
      </Glass>
    </SkyPage>
  );
}
