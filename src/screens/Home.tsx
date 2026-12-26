import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { SignUpButton } from '@/account/SignUpButton';
import { welcome } from '@/info/content';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, stories } from '@/stories/catalog';
import { BouncyHeading } from '@/ui/BouncyHeading';
import { glow, GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { LibraryButton } from '@/ui/LibraryButton';
import { SkyPage } from '@/ui/Page';
import { SparkLink } from '@/ui/SparkLink';
import { useHydrated } from '@/ui/useHydrated';
import { useWorldMood } from '@/ui/worldMood';

import { HomeSlides } from './HomeSlides';
import { HomeStarter } from './HomeStarter';
import { HomeWelcome } from './HomeWelcome';
import { VibeTile } from './VibeTile';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

/**
 * The front page, for a family's first visit and every one after: what Lullumi
 * is beside the picture show, a story to pick or make, then what a parent
 * wants to know.
 */
export function Home() {
  return (
    <SkyPage wide>
      <Stack gap="6">
        <View style={[styles.row, styles.even]}>
          <Glass style={[styles.half, styles.pitch]}>
            <Text role="heading" style={[glow, styles.center]}>
              Lullumi
            </Text>
            <GlowHeading level="1" size="xl" style={[styles.center, styles.headline]}>
              {welcome.headline}
            </GlowHeading>
            <Text role="body" style={[styles.center, styles.line]}>
              {welcome.line}
            </Text>
            <Inline gap="3" justify="center" wrap="wrap">
              <SparkLink href="/examples">Read a story free</SparkLink>
              <LibraryButton soft />
            </Inline>
          </Glass>
          <View style={styles.half}>
            <HomeSlides />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.times}>
            <TimeOfDay />
          </View>
          <View style={styles.starter}>
            <HomeStarter />
          </View>
        </View>

        <HomeWelcome />

        <Glass>
          <Stack gap="4" align="center">
            <GlowHeading level="2" size="md" style={styles.center}>
              Your next story is ready
            </GlowHeading>
            <Text role="body" tone="secondary" style={styles.center}>
              Try Lullumi first. No account needed.
            </Text>
            <Inline gap="3" justify="center" align="center" wrap="wrap">
              <SparkLink href="/examples">Read a story free</SparkLink>
              <SignUpButton />
            </Inline>
            <GrownUpsLink />
          </Stack>
        </Glass>
      </Stack>
    </SkyPage>
  );
}

/** Asks what time it is, then shows books for it. */
function TimeOfDay() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, pickMood] = useWorldMood();
  return (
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
  // Side by side where both fit, one under the other on a phone.
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'flex-start', gap: 24 },
  even: { alignItems: 'stretch' },
  half: { flexGrow: 1, flexShrink: 1, flexBasis: 320 },
  times: { flexGrow: 3, flexShrink: 1, flexBasis: 340 },
  starter: { flexGrow: 2, flexShrink: 1, flexBasis: 300 },
  pitch: { justifyContent: 'center', gap: 18 },
  headline: { fontSize: 44, lineHeight: 50 },
  line: { fontSize: 18, lineHeight: 27, maxWidth: 440, alignSelf: 'center' },
  center: { textAlign: 'center' },
});
