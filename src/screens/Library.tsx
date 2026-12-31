import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams, useRouter } from 'expo-router';
import { Suspense } from 'react';

import { clockHour, usualHours, type TimeOfDay } from '@/modes/time';
import { useModeOf, useTimeOfDay } from '@/modes/useMode';
import { useSignedIn } from '@/account/useSignedIn';
import {
  isMood,
  moodLabel,
  moodList,
  moodsOf,
  shelfList,
  shelfNames,
  shelfOf,
  stories,
  type Mood,
  type Story,
} from '@/stories/catalog';
import { OwnShelves } from '@/stories/OwnShelves';
import { ShelfRow, storyCount } from '@/stories/ShelfRow';
import { ChoiceChips } from '@/ui/ChoiceChips';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { tapSize } from '@/ui/tapSize';
import { useHydrated } from '@/ui/useHydrated';
import { useWide } from '@/ui/wide';

type Shelf = Mood | 'all';

/** The books that are awake at each time of day. */
const moodAt: Readonly<Record<TimeOfDay, Mood>> = { night: 'bedtime', day: 'daytime' };

const timesOfDay = ['day', 'night'] as const;
const names: Readonly<Record<TimeOfDay, string>> = { day: '☀️ Daytime', night: '🌙 Nighttime' };

const shelves: readonly { value: Shelf; text: string }[] = [
  { value: 'all', text: '📚 All' },
  ...moodList.map((mood) => ({ value: mood, text: moodLabel(mood) })),
];

/**
 * Every story, one row per genre shelf that scrolls sideways, filtered by kind;
 * the filter lives in the address (`?mood=`). A signed-in family gets the books
 * of the time of day it is, and sees when the others wake up.
 */
export function Library() {
  const router = useRouter();
  const params = useLocalSearchParams<{ mood?: string }>();
  const hydrated = useHydrated();
  const wide = useWide();
  const { mode, settings } = useTimeOfDay();
  const now = useModeOf()(settings?.choice ?? 'auto');
  const { nightFrom, dayFrom } = settings ?? usualHours;
  const signedIn = useSignedIn() ?? false;
  // At night the shelf opens on bedtime stories; any other shelf is a tap away.
  const fallback: Shelf = mode === 'night' ? 'bedtime' : 'all';
  const asked = params.mood === 'all' || isMood(params.mood) ? params.mood : undefined;
  // A family's own hours decide (Vanessa, 12-28: "strictly"); a visitor may look at everything.
  const shelf: Shelf = signedIn ? moodAt[now] : hydrated && asked ? asked : fallback;
  const mood = shelf === 'all' ? undefined : shelf;
  // At the other time of day a family's own books stay on their shelf, asleep.
  const wakesAt = (story: Pick<Story, 'id' | 'mood'>) =>
    signedIn && !moodsOf(story).includes(moodAt[now])
      ? clockHour(now === 'night' ? dayFrom : nightFrom)
      : undefined;
  const shown = mood ? stories.filter((s) => moodsOf(s).includes(mood)) : stories;

  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'My Library' }} />
      <Glass daytime={shelf === 'daytime'}>
        <Stack gap="5">
          <PageTitle>My Library</PageTitle>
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

          {signedIn ? (
            <ChoiceChips
              label="Books for now"
              options={timesOfDay.map((time) => ({
                value: time,
                text:
                  time === now
                    ? names[time]
                    : `${names[time]} · Zzz… until ${clockHour(time === 'day' ? dayFrom : nightFrom)}`,
                disabled: time !== now,
              }))}
              value={now}
              size={wide ? 'lg' : 'sm'}
              onChange={() => {}}
            />
          ) : (
            <ChoiceChips
              label="Kind of story"
              options={shelves}
              value={shelf}
              size={wide ? 'lg' : 'sm'}
              onChange={(value) =>
                router.setParams({ mood: value === fallback ? undefined : value })
              }
            />
          )}

          {/* Saved stories are only known once the page is running. */}
          {hydrated ? (
            <Suspense fallback={null}>
              <OwnShelves wakesAt={wakesAt} />
            </Suspense>
          ) : null}

          <Text role={wide ? 'body' : 'bodySm'} tone="secondary">
            {storyCount(shown.length)}
          </Text>

          {shelfList.map((name) => {
            const row = shown.filter((story) => shelfOf(story) === name);
            if (row.length === 0) return null;
            return (
              <ShelfRow
                key={name}
                name={shelfNames[name]}
                books={row.map((story) => ({ story }))}
              />
            );
          })}
        </Stack>
      </Glass>
    </SkyPage>
  );
}
