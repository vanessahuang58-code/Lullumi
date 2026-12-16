import { useCache, useFetch } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { useHydrated } from '@/ui/useHydrated';

import { ModeSwitch, ModeSwitchWaiting } from './ModeSwitch';
import { Stickers } from './Stickers';
import { getTreasure } from './treasure';
import { useTimeOfDay } from './useMode';

/** Home's time-of-day corner: the Day / Night switch, the grown-ups' page, and what each mode offers. */
export function HomeMode() {
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  return (
    <Stack gap="3">
      <Inline gap="3" align="center" wrap="nowrap">
        <View style={styles.fill}>
          {hydrated ? (
            <Suspense fallback={<ModeSwitchWaiting />}>
              <ModeSwitch />
            </Suspense>
          ) : (
            <ModeSwitchWaiting />
          )}
        </View>
        <Link href="/grownups" asChild>
          <Button variant="soft" tone="neutral" size="lg" accessibilityLabel="For grown-ups">
            ⚙️
          </Button>
        </Link>
      </Inline>
      <Text role="bodySm" tone="secondary">
        {mode === 'night'
          ? 'Bedtime: one calm story with the narrator, then lights off and goodnight.'
          : 'After dinner: tap the pictures, choose the path, read along and earn stickers.'}
      </Text>
      {mode === 'day' ? <StickerShelf /> : null}
    </Stack>
  );
}

/** The sticker book on Home, once there is a sticker in it. */
function StickerShelf() {
  const hydrated = useHydrated();
  useFetch(getTreasure, ...(hydrated ? [] : ([null] as const)));
  const treasure = useCache(getTreasure, ...(hydrated ? [] : ([null] as const)));
  if (!treasure || (treasure.stickers.length === 0 && treasure.stars === 0)) return null;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        <Inline justify="between" align="center" gap="3">
          <Heading level="2" size="sm">
            📒 My sticker book
          </Heading>
          <Text role="label">{`⭐ ${treasure.stars} stars`}</Text>
        </Inline>
        <Stickers stickers={treasure.stickers} />
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
