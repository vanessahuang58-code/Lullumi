import { a11yState, Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { Suspense } from 'react';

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
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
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
          <PageTitle>My story library</PageTitle>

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

          {/* Saved stories are only known once the page is running. */}
          {hydrated ? (
            <Suspense fallback={null}>
              <MadeShelf mood={shelf === 'all' ? undefined : shelf} />
            </Suspense>
          ) : null}

          <Text role="bodySm" tone="secondary">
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
