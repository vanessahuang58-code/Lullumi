import { Surface, Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { moods, stories, type Mood } from '@/stories/catalog';
import { Bookshelf } from '@/stories/Bookshelf';
import { useHydrated } from '@/ui/useHydrated';

type Shelf = Mood | 'all';

const shelves: readonly { value: Shelf; label: string }[] = [
  { value: 'all', label: '📚 All' },
  ...(Object.keys(moods) as Mood[]).map((mood) => ({
    value: mood,
    label: `${moods[mood].icon} ${moods[mood].label}`,
  })),
];

function isMood(value: unknown): value is Mood {
  return typeof value === 'string' && value in moods;
}

/** Every saved story, filtered by kind; the filter lives in the address (`?mood=`). */
export function Library() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mood?: string }>();
  const hydrated = useHydrated();
  const shelf: Shelf = hydrated && isMood(params.mood) ? params.mood : 'all';
  const shown = shelf === 'all' ? stories : stories.filter((s) => s.mood === shelf);

  return (
    <Surface elevation="flat" radius="none" style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Screen.Screen options={{ title: 'My story library' }} />
        <Stack gap="5" style={styles.column}>
          <Inline gap="2" align="center" wrap="nowrap">
            <Link href="/" asChild>
              <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
                ←
              </Button>
            </Link>
            <Heading level="1" size="lg" style={styles.shrink}>
              My story library
            </Heading>
          </Inline>

          <Inline
            gap="2"
            wrap="wrap"
            accessibilityRole="radiogroup"
            accessibilityLabel="Kind of story"
          >
            {shelves.map(({ value, label }) => {
              const selected = value === shelf;
              return (
                <Button
                  key={value}
                  tone="accent"
                  variant={selected ? 'solid' : 'soft'}
                  size="sm"
                  accessibilityRole="radio"
                  aria-checked={selected}
                  onPress={() => router.setParams({ mood: value === 'all' ? undefined : value })}
                >
                  {label}
                </Button>
              );
            })}
          </Inline>

          <Text role="bodySm" tone="secondary">
            {shown.length === 1 ? '1 story' : `${shown.length} stories`}
          </Text>

          <Bookshelf stories={shown} />
        </Stack>
      </ScrollView>
    </Surface>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  scroll: { alignItems: 'center', padding: 16, paddingBottom: 40 },
  column: { width: '100%', maxWidth: 760 },
  shrink: { flexShrink: 1 },
});
