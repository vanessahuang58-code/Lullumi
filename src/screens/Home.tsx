import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, Text as Words, View } from 'react-native';

import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { playful } from '@/theme/themes';
import { BouncyHeading } from '@/ui/BouncyHeading';
import { buttonGlow } from '@/ui/buttonGlow';
import { glow, GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';
import { useWorldMood } from '@/ui/worldMood';

import { HomeSlides } from './HomeSlides';
import { HomeWelcome } from './HomeWelcome';
import { VibeTile } from './VibeTile';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

export function Home() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, pickMood] = useWorldMood();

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
            <Button tone="accent" size="lg" style={styles.first}>
              {/* Light words in dark mode too, where a button's own are dark. */}
              <Words style={[styles.playful, styles.firstWords]}>✨ New story</Words>
            </Button>
          </Link>
          <Link href="/library" asChild>
            <Button tone="accent" variant="soft" size="lg" style={buttonGlow.bright}>
              <Words style={styles.playful}>📚 My library</Words>
            </Button>
          </Link>
        </Inline>

        <Glass>
          <Stack gap="6">
            <Stack gap="3">
              <BouncyHeading
                level={2}
                letter={(letter) => (
                  <Text role="heading" style={glow}>
                    {letter}
                  </Text>
                )}
              >
                What time is it?
              </BouncyHeading>
              <Inline
                gap="3"
                align="stretch"
                wrap="wrap"
                accessibilityRole="radiogroup"
                accessibilityLabel="Story vibe"
              >
                {moodList.map((kind) => (
                  <VibeTile
                    key={kind}
                    kind={kind}
                    selected={kind === mood}
                    onPick={() => pickMood(kind)}
                  />
                ))}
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

        <HomeWelcome />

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
  // One plain style each: a list of them gets lost on its way through the link.
  first: { ...StyleSheet.flatten(buttonGlow.bright), backgroundImage: brand.spark },
  playful: { fontFamily: playful, fontSize: 19, fontWeight: 600 },
  firstWords: { color: brand.moonlight },
  center: { textAlign: 'center' },
});
