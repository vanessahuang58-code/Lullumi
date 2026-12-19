import { useCache, useFetch } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { InfoTip } from '@/ui/InfoTip';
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
        <InfoTip label="About Day and Night">
          {mode === 'night'
            ? 'Bedtime: one calm story with the narrator, then lights off and goodnight.'
            : 'After dinner: tap the pictures, choose the path, read along and earn stickers.'}
        </InfoTip>
        <Link href="/grownups" asChild>
          <Button variant="soft" tone="neutral" size="lg" accessibilityLabel="For grown-ups">
            ⚙️
          </Button>
        </Link>
      </Inline>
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
          <Inline gap="2" align="center" wrap="nowrap">
            <Heading level="2" size="sm">
              📒 My sticker book
            </Heading>
            <InfoTip label="About stickers">
              Finish a book for a sticker. Reading pages out loud earns shiny ones, and magic stars.
            </InfoTip>
          </Inline>
          <Text role="label">{`⭐ ${treasure.stars} stars`}</Text>
        </Inline>
        <Stickers stickers={treasure.stickers} />
      </Stack>
    </Card>
  );
}

const styles = StyleSheet.create({ fill: { flex: 1 } });
