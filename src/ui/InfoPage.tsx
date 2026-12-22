import { Button, Heading, Inline, Stack } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet } from 'react-native';

import { Glass } from './Glass';
import { SkyPage } from './Page';

/** A page about Lullumi: a title with the way home, then its words on glass. */
export function InfoPage({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <SkyPage>
      <Screen.Screen options={{ title }} />
      <Glass>
        <Stack gap="6">
          <Inline gap="2" align="center" wrap="nowrap">
            <Link href="/" asChild>
              <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
                ←
              </Button>
            </Link>
            <Heading level="1" size="lg" style={styles.shrink}>
              {title}
            </Heading>
          </Inline>
          {children}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
