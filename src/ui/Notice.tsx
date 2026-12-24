import { Heading, Stack, Text } from '@reactive/silk-native';
import type { ReactNode } from 'react';

import { Page } from './Page';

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
    <Page>
      <Stack gap="4" align="center">
        <Heading level="1" size="lg">
          {heading}
        </Heading>
        <Text role="body" tone="secondary">
          {text}
        </Text>
        {children}
      </Stack>
    </Page>
  );
}
