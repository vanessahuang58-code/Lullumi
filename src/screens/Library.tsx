import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { Suspense } from 'react';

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
import { ChoiceChips } from '@/ui/ChoiceChips';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { tapSize } from '@/ui/tapSize';
import { useHydrated } from '@/ui/useHydrated';
import { useWide } from '@/ui/wide';

type Shelf = Mood | 'all';

const shelves: readonly { value: Shelf; text: string }[] = [
  { value: 'all', text: '📚 All' },
  ...moodList.map((mood) => ({ value: mood, text: moodLabel(mood) })),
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

          <ChoiceChips
            label="Kind of story"
            options={shelves}
            value={shelf}
            size={wide ? 'lg' : 'sm'}
            onChange={(value) => router.setParams({ mood: value === fallback ? undefined : value })}
          />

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
