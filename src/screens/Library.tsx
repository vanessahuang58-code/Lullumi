import { Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet } from 'react-native';

import { Bookshelf } from '@/stories/Bookshelf';
import { isMood, moodLabel, moods, stories, type Mood } from '@/stories/catalog';
import { Page, pageColumn } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

type Shelf = Mood | 'all';

const shelves: readonly { value: Shelf; label: string }[] = [
  { value: 'all', label: '📚 All' },
  ...(Object.keys(moods) as Mood[]).map((mood) => ({ value: mood, label: moodLabel(mood) })),
];

/** Every saved story, filtered by kind; the filter lives in the address (`?mood=`). */
export function Library() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mood?: string }>();
  const hydrated = useHydrated();
  const shelf: Shelf = hydrated && isMood(params.mood) ? params.mood : 'all';
  const shown = shelf === 'all' ? stories : stories.filter((s) => s.mood === shelf);

  return (
    <Page>
      <Screen.Screen options={{ title: 'My story library' }} />
      <Stack gap="5" style={pageColumn}>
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
    </Page>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
});
