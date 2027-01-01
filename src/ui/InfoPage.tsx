import { Stack } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import type { ReactNode } from 'react';

import { Glass } from './Glass';
import { SkyPage } from './Page';
import { PageTitle } from './PageTitle';

/** A page about Lullumi: a title with the way home, then its words on glass. */
export function InfoPage({
  title,
  wide,
  children,
}: {
  readonly title: string;
  readonly wide?: boolean;
  readonly children: ReactNode;
}) {
  return (
    <SkyPage wide={wide}>
      <Screen.Screen options={{ title }} />
      <Glass>
        <Stack gap="6">
          <PageTitle>{title}</PageTitle>
          {children}
        </Stack>
      </Glass>
    </SkyPage>
  );
}
