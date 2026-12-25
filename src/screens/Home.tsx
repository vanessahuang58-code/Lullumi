import {
  a11yState,
  Button,
  Card,
  Heading,
  Inline,
  Pressable,
  Stack,
  Text,
} from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { crew, crewPictures, mainIds } from '@/crew/friends';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, stories, type Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

import { HomeSlides } from './HomeSlides';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

export function Home() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, setMood] = useState<Mood>();

  return (
    <SkyPage>
      <Stack gap="6">
        <View>
          <HomeSlides />
          {/* The pictures already show the name and promise; these keep them for screen readers and search. */}
          <View style={styles.srOnly} testID="sr-only">
            <GlowHeading level="1" size="xl">
              Lullumi
            </GlowHeading>
            <Text role="body">
              Personalized, read-along storybook adventures where your child is the hero.
            </Text>
          </View>
        </View>

        <Inline gap="3" justify="center" wrap="wrap">
          <Link href="/make" asChild>
            <Button tone="accent" size="lg">
              ✨ New story
            </Button>
          </Link>
          <Link href="/library" asChild>
            <Button tone="accent" variant="soft" size="lg">
              📚 My library
            </Button>
          </Link>
        </Inline>

        <MeetTheCrew />

        <Glass>
          <Stack gap="6">
            <Stack gap="3">
              <GlowHeading level="2" size="md">
                What time is it?
              </GlowHeading>
              <Inline
                gap="3"
                wrap="wrap"
                accessibilityRole="radiogroup"
                accessibilityLabel="Story vibe"
              >
                {moodList.map((kind) => {
                  const selected = kind === mood;
                  return (
                    <Card
                      key={kind}
                      interactive="true"
                      padding="4"
                      radius="lg"
                      accessibilityRole="radio"
                      {...a11yState({ checked: selected })}
                      onPress={() => setMood(kind)}
                      style={[styles.vibe, selected && styles.picked]}
                    >
                      <Inline gap="3" align="center" wrap="nowrap">
                        <Text role="body" style={styles.vibeIcon} accessible={false}>
                          {moods[kind].icon}
                        </Text>
                        <Stack gap="1" style={styles.shrink}>
                          <Heading level="3" size="sm">
                            {moods[kind].vibe}
                          </Heading>
                          <Text role="bodySm" tone="secondary">
                            {moods[kind].feel}
                          </Text>
                        </Stack>
                      </Inline>
                    </Card>
                  );
                })}
              </Inline>
            </Stack>

            {mood && (
              <Stack gap="3">
                <Inline justify="between" align="center">
                  <GlowHeading level="2" size="md">
                    {moods[mood].icon} {moods[mood].vibe}
                  </GlowHeading>
                  <Link href={{ pathname: '/library', params: { mood } }} asChild>
                    <Button variant="ghost" tone="accent" size="sm">
                      See all
                    </Button>
                  </Link>
                </Inline>
                <Bookshelf stories={stories.filter((s) => s.mood === mood).slice(0, shelfPeek)} />
              </Stack>
            )}
          </Stack>
        </Glass>

        <Glass>
          <Stack gap="3" align="center">
            <GlowHeading level="2" size="md">
              Save your family’s place
            </GlowHeading>
            <Text role="body" tone="secondary" style={styles.center}>
              Try Lullumi first. No account needed.
            </Text>
            <Inline gap="3" justify="center" align="center" wrap="wrap">
              {/* Off until parent accounts are ready to keep a phone number or email safe. */}
              <Button tone="accent" size="lg" disabled>
                Sign up or log in (coming soon)
              </Button>
              <GrownUpsLink />
            </Inline>
          </Stack>
        </Glass>
      </Stack>
    </SkyPage>
  );
}

/**
 * The way into the grown-ups area. A quiet dot asks for a look when the story
 * maker has left notes that need one; saved notes are only read once the page runs.
 */
function GrownUpsLink() {
  const hydrated = useHydrated();
  if (!hydrated) return <GrownUpsButton />;
  return (
    <Suspense fallback={<GrownUpsButton />}>
      <GrownUpsAlert />
    </Suspense>
  );
}

function GrownUpsAlert() {
  const log = useSuspense(getSafetyLog);
  return <GrownUpsButton alert={needsGrownUp(log)} />;
}

function GrownUpsButton({ alert = false }: { readonly alert?: boolean }) {
  return (
    <Link href="/grown-ups" asChild>
      <Button
        variant="ghost"
        tone="neutral"
        size="sm"
        accessibilityLabel={alert ? 'For grown-ups: new notes to read' : undefined}
      >
        {alert ? '🔒 For grown-ups ●' : '🔒 For grown-ups'}
      </Button>
    </Link>
  );
}

/** The friends on the home page tab, as on the crew poster. */
const tabFriends = mainIds;

/** The night-sky tab that opens Meet our companions: a ribbon and the four main friends. */
function MeetTheCrew() {
  return (
    <Link href="/crew" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Meet our companions: ${crew.length} animal friends`}
        style={styles.crew}
      >
        <View style={styles.crewTop}>
          <GlowHeading level="2" size="lg" style={styles.crewTitle}>
            Meet our companions!
          </GlowHeading>
          <View style={styles.crewArt}>
            {tabFriends.map((id) => (
              <Image
                key={id}
                source={crewPictures[id]}
                style={styles.crewFriend}
                contentFit="contain"
                contentPosition="bottom"
                accessible={false}
              />
            ))}
          </View>
        </View>
        <View style={styles.crewTag}>
          <Text role="caption" style={styles.crewText}>
            {`Tap to meet all ${crew.length} friends →`}
          </Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  srOnly: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
  crew: {
    width: '100%',
    maxWidth: 620,
    alignSelf: 'center',
    borderRadius: 28,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: brand.honey,
    backgroundColor: brand.night,
  },
  crewTitle: { color: brand.moonlight, textAlign: 'center' },
  crewTop: { gap: 14, paddingTop: 16, paddingHorizontal: 12 },
  crewArt: { flexDirection: 'row', justifyContent: 'center', gap: 6 },
  crewFriend: {
    flex: 1,
    maxWidth: 104,
    aspectRatio: 3 / 4,
    filter: 'drop-shadow(0 4px 4px rgba(0, 0, 0, 0.35))',
  },
  crewTag: { paddingHorizontal: 16, paddingVertical: 12, gap: 2 },
  crewText: { color: brand.honey, textAlign: 'center' },
  vibe: { flexGrow: 1, flexBasis: 280, borderWidth: 2, borderColor: 'transparent' },
  picked: { borderColor: brand.honey },
  vibeIcon: { fontSize: 36, lineHeight: 44 },
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
});
