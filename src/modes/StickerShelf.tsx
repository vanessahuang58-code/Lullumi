import { useCache, useFetch } from '@data-client/react';
import { Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';

import { useHydrated } from '@/ui/useHydrated';

import { Stickers, StickersTip } from './Stickers';
import { getTreasure } from './treasure';
import { useTimeOfDay } from './useMode';

/** The sticker book on the home page by day, once there is a sticker in it. */
export function StickerShelf() {
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  const args = hydrated ? ([] as const) : ([null] as const);
  useFetch(getTreasure, ...args);
  const treasure = useCache(getTreasure, ...args);
  if (mode === 'night' || !treasure) return null;
  if (treasure.stickers.length === 0 && treasure.stars === 0) return null;
  return (
    <Card padding="4" radius="lg">
      <Stack gap="3">
        <Inline justify="between" align="center" gap="3">
          <Inline gap="2" align="center" wrap="nowrap">
            <Heading level="2" size="sm">
              📒 My sticker book
            </Heading>
            <StickersTip />
          </Inline>
          <Text role="label">{`⭐ ${treasure.stars} stars`}</Text>
        </Inline>
        <Stickers stickers={treasure.stickers} />
      </Stack>
    </Card>
  );
}
