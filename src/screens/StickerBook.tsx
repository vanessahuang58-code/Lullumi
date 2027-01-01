import { Inline } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import { Suspense } from 'react';

import { StickerPage } from '@/stickers/StickerPage';
import { SparkLink } from '@/ui/SparkLink';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';

/** The child's sticker page, opened from the meter: stickers to look at, place and move for fun. */
export function StickerBook() {
  const hydrated = useHydrated();
  return (
    <>
      <Screen.Screen options={{ title: 'My stickers' }} />
      {/* Stickers are only known once the page is running. */}
      {hydrated ? (
        <Suspense fallback={<Waiting text="Getting your stickers…" />}>
          <StickerPage
            footer={
              <Inline gap="3" justify="center" wrap="wrap">
                <SparkLink soft dismissTo href="/">
                  🏠 Home
                </SparkLink>
                <SparkLink soft href="/goals">
                  🎯 My goals
                </SparkLink>
                <SparkLink soft href="/shop">
                  🛍️ Lumi shop
                </SparkLink>
                <SparkLink href="/library">📖 Find a book</SparkLink>
              </Inline>
            }
          />
        </Suspense>
      ) : (
        <Waiting text="Getting your stickers…" />
      )}
    </>
  );
}
