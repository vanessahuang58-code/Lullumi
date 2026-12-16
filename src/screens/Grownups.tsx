import { Button, Heading, Inline, Spinner, Stack } from '@reactive/silk-native';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { ModeSettingsPanel } from '@/modes/ModeSettingsPanel';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

/** The grown-ups' page: Day and Night, bedtime limits, music and light. */
export function Grownups() {
  const hydrated = useHydrated();
  return (
    <Page>
      <Screen.Screen options={{ title: 'For grown-ups' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            For grown-ups
          </Heading>
        </Inline>
        {/* Saved settings are only known once the page is running. */}
        {hydrated ? (
          <Suspense fallback={<Waiting />}>
            <ModeSettingsPanel />
          </Suspense>
        ) : (
          <Waiting />
        )}
      </Stack>
    </Page>
  );
}

function Waiting() {
  // The layout check waits for this to go before it measures the page.
  return (
    <View testID="waiting">
      <Spinner size="lg" />
    </View>
  );
}

const styles = StyleSheet.create({ shrink: { flexShrink: 1 } });
