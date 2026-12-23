import { a11yState, Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useTimeOfDay } from '@/modes/useMode';
import {
  isMood,
  moodLabel,
  moodList,
  shelfList,
  shelfNames,
  shelfOf,
  stories,
  type Mood,
} from '@/stories/catalog';
import { StoryCard } from '@/stories/StoryCard';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

type Shelf = Mood | 'all';

const shelves: readonly { value: Shelf; label: string }[] = [
  { value: 'all', label: '📚 All' },
  ...moodList.map((mood) => ({ value: mood, label: moodLabel(mood) })),
];

/**
 * Every story, one row per genre shelf that scrolls sideways, filtered by kind;
 * the filter lives in the address (`?mood=`).
 */
export function Library() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mood?: string }>();
  const hydrated = useHydrated();
  const { mode } = useTimeOfDay();
  // At night the shelf opens on bedtime stories; any other shelf is a tap away.
  const fallback: Shelf = mode === 'night' ? 'bedtime' : 'all';
  const asked = params.mood === 'all' || isMood(params.mood) ? params.mood : undefined;
  const shelf: Shelf = hydrated && asked ? asked : fallback;
  const shown = shelf === 'all' ? stories : stories.filter((s) => s.mood === shelf);

  return (
    <Page>
      <Screen.Screen options={{ title: 'My story library' }} />
      <Stack gap="5">
        <Inline gap="2" align="center" wrap="nowrap">
          <Link href="/" asChild>
            <Button variant="ghost" tone="neutral" size="lg" accessibilityLabel="Back home">
              ←
            </Button>
          </Link>
          <Heading level="1" size="lg" style={styles.shrink}>
            My story library
          </Heading>
          <Link href="/words" asChild>
            <Button tone="accent" variant="soft" size="lg" accessibilityLabel="My word stars">
              ⭐
            </Button>
          </Link>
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
                {...a11yState({ checked: selected })}
                onPress={() => router.setParams({ mood: value === fallback ? undefined : value })}
              >
                {label}
              </Button>
            );
          })}
        </Inline>

        <Text role="bodySm" tone="secondary">
          {storyCount(shown.length)}
        </Text>

        {shelfList.map((name) => {
          const row = shown.filter((story) => shelfOf(story) === name);
          if (row.length === 0) return null;
          return (
            <Stack key={name} gap="3">
              <Heading level="2" size="sm">
                {shelfNames[name]}
              </Heading>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.row}
                accessibilityLabel={`${shelfNames[name]}, ${storyCount(row.length)}`}
              >
                {row.map((story) => (
                  <View key={story.id} style={styles.book}>
                    <StoryCard story={story} />
                  </View>
                ))}
              </ScrollView>
            </Stack>
          );
        })}
      </Stack>
    </Page>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  row: { gap: 16, paddingBottom: 4 },
  book: { width: 150 },
});

/** "1 story" or "12 stories". */
export function storyCount(count: number): string {
  return count === 1 ? '1 story' : `${count} stories`;
}
