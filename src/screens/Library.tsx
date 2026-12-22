import { a11yState, Button, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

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
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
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
  const shelf: Shelf = hydrated && isMood(params.mood) ? params.mood : 'all';
  const shown = shelf === 'all' ? stories : stories.filter((s) => s.mood === shelf);

  return (
    <SkyPage>
      <Screen.Screen options={{ title: 'My story library' }} />
      <Glass>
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
                  onPress={() => router.setParams({ mood: value === 'all' ? undefined : value })}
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
      </Glass>
    </SkyPage>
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
