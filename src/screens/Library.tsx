import { a11yState, Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, Text as Words } from 'react-native';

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
import { MadeShelf } from '@/stories/MadeShelf';
import { ShelfRow, storyCount } from '@/stories/ShelfRow';
import { StoryCard } from '@/stories/StoryCard';
import { brand } from '@/theme/palette';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { tapSize } from '@/ui/tapSize';
import { useHydrated } from '@/ui/useHydrated';
import { useWide } from '@/ui/wide';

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
  const wide = useWide();
  const { mode } = useTimeOfDay();
  // At night the shelf opens on bedtime stories; any other shelf is a tap away.
  const fallback: Shelf = mode === 'night' ? 'bedtime' : 'all';
  const asked = params.mood === 'all' || isMood(params.mood) ? params.mood : undefined;
  const shelf: Shelf = hydrated && asked ? asked : fallback;
  const shown = shelf === 'all' ? stories : stories.filter((s) => s.mood === shelf);

  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'My story library' }} />
      <Glass daytime={shelf === 'daytime'}>
        <Stack gap="5">
          <PageTitle>My story library</PageTitle>
          <Inline gap="2" wrap="wrap">
            <Link href="/words" asChild>
              <Button tone="accent" variant="soft" size={wide ? 'lg' : 'md'} style={tapSize.least}>
                ⭐ My word stars
              </Button>
            </Link>
            <Link href="/arcade" asChild>
              <Button tone="accent" variant="soft" size={wide ? 'lg' : 'md'} style={tapSize.least}>
                🕹️ Star Arcade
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
                  size={wide ? 'lg' : 'sm'}
                  style={[tapSize.least, selected && styles.picked]}
                  accessibilityRole="radio"
                  {...a11yState({ checked: selected })}
                  onPress={() => router.setParams({ mood: value === fallback ? undefined : value })}
                >
                  {selected ? <Words style={styles.pickedWords}>{label}</Words> : label}
                </Button>
              );
            })}
          </Inline>

          {/* Saved stories are only known once the page is running. */}
          {hydrated ? (
            <Suspense fallback={null}>
              <MadeShelf mood={shelf === 'all' ? undefined : shelf} />
            </Suspense>
          ) : null}

          <Text role={wide ? 'body' : 'bodySm'} tone="secondary">
            {storyCount(shown.length)}
          </Text>

          {shelfList.map((name) => {
            const row = shown.filter((story) => shelfOf(story) === name);
            if (row.length === 0) return null;
            return (
              <ShelfRow key={name} name={shelfNames[name]} count={row.length}>
                {row.map((story) => (
                  <StoryCard key={story.id} story={story} />
                ))}
              </ShelfRow>
            );
          })}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

const styles = StyleSheet.create({
  picked: { backgroundImage: brand.spark },
  // Light in dark mode too, where a button's own words are dark.
  pickedWords: { color: brand.moonlight, fontWeight: 700 },
});
