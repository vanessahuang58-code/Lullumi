import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@reactive/silk-native';

import { Image } from '@/ui/Image';
import { useHydrated } from '@/ui/useHydrated';

import type { Story } from './catalog';
import { spookyBooks } from './spooky';
import { useLocked } from './useLocked';

/**
 * Blurs a spooky book's cover, which can be scary itself, and puts a lock on it,
 * until the book is known to be open.
 */
export function LockedCover({ story }: { readonly story: Story }) {
  const hydrated = useHydrated();
  if (!spookyBooks.has(story.id)) return null;
  if (!hydrated) return <Lock story={story} />;
  return (
    <Suspense fallback={<Lock story={story} />}>
      <LockIfLocked story={story} />
    </Suspense>
  );
}

function LockIfLocked({ story }: { readonly story: Story }) {
  const locked = useLocked();
  return locked(story.id) ? <Lock story={story} /> : null;
}

function Lock({ story }: { readonly story: Story }) {
  return (
    <View style={styles.shade} testID="locked">
      <Image source={story.cover} blurRadius={8} style={styles.blurred} />
      <View style={styles.dim} />
      <View style={styles.moon}>
        <Text style={styles.lock}>🔒</Text>
      </View>
      <View style={styles.label}>
        <Text role="caption" style={styles.words}>
          Opens in 3rd grade
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shade: {
    ...StyleSheet.absoluteFill,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  blurred: { ...StyleSheet.absoluteFill, transform: [{ scale: 1.1 }] },
  dim: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(24, 20, 52, 0.4)' },
  moon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffe9b0',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 0 24px rgba(255, 224, 150, 0.65)',
  },
  lock: { fontSize: 30, lineHeight: 38 },
  label: {
    position: 'absolute',
    bottom: 10,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    backgroundColor: 'rgba(24, 20, 52, 0.82)',
  },
  words: { color: '#ffe9b0', fontWeight: 700 },
});
