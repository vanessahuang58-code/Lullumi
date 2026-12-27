import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { AccountBar } from '@/account/AccountBar';
import { SignUpButton } from '@/account/SignUpButton';
import { getAvatarLook } from '@/avatar/look';
import { MyHero } from '@/avatar/MyHero';
import { welcome } from '@/info/content';
import { timeForMood } from '@/modes/useMode';
import { useModeChoice } from '@/modes/useModeChoice';
import { GoalShelf } from '@/goals/GoalShelf';
import { PrizeShelf } from '@/prizes/PrizeShelf';
import { KeepReading } from '@/reader/KeepReading';
import { getReaderSettings } from '@/reader/settings';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { moodList, moods, stories, type Mood } from '@/stories/catalog';
import { ShelfRow } from '@/stories/ShelfRow';
import { Band } from '@/ui/Band';
import { BouncyHeading } from '@/ui/BouncyHeading';
import { glow, GlowHeading } from '@/ui/GlowHeading';
import { LibraryButton } from '@/ui/LibraryButton';
import { BandPage } from '@/ui/Page';
import { SparkLink } from '@/ui/SparkLink';
import { useHydrated } from '@/ui/useHydrated';
import { fluid, useWide } from '@/ui/wide';
import { useWorldMood } from '@/ui/worldMood';

import { HomeCovers } from './HomeCovers';
import { HomeSlides, underPicture } from './HomeSlides';
import { HomeStarter } from './HomeStarter';
import { HomeWelcome } from './HomeWelcome';
import { VibeTile } from './VibeTile';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 12;

/**
 * The front page, for a family's first visit and every one after: what Lullumi
 * is beside the picture show, a story to pick or make, then what a parent
 * wants to know.
 */
export function Home() {
  const wide = useWide();
  return (
    <BandPage>
      <Band ground="sky" vines>
        <AccountBar />
        {/* A phone shows it first; a laptop keeps the covers level with the picture show. */}
        {wide ? null : <KeepReading />}
        <View style={[styles.hero, wide && styles.level]}>
          <View style={[styles.half, styles.pitch, wide && styles.clearOfControls]}>
            <Greeting />
            <Text role="heading" style={glow}>
              Lullumi
            </Text>
            <GlowHeading level="1" size="xl" style={styles.headline}>
              {welcome.headline}
            </GlowHeading>
            <Text role="body" style={styles.line}>
              {welcome.line}
            </Text>
            <Inline gap="3" wrap="wrap">
              <SparkLink href="/world">Read a story free</SparkLink>
              <SparkLink soft href="/make">
                ✨ Make my own story
              </SparkLink>
              <LibraryButton soft />
            </Inline>
            <HomeCovers />
          </View>
          <View style={styles.half}>
            <HomeSlides />
          </View>
        </View>
      </Band>

      <Band ground="violet">
        <View style={styles.stories}>
          {wide ? <KeepReading /> : null}
          <TimeOfDay />
          <PrizeShelf />
          <GoalShelf />
          <HomeStarter />
        </View>
      </Band>

      <HomeWelcome />

      <Band ground="sky" vines>
        <Stack gap="4" align="center">
          <GlowHeading level="2" size="lg" style={styles.center}>
            Your next story is ready
          </GlowHeading>
          <Text role="body" style={styles.center}>
            Try Lullumi first. No account needed.
          </Text>
          <Inline gap="3" justify="center" align="center" wrap="wrap">
            <SparkLink href="/try">Try your own story</SparkLink>
            <SignUpButton />
          </Inline>
          <Inline justify="center">
            <GrownUpsLink />
          </Inline>
        </Stack>
      </Band>
    </BandPage>
  );
}

/** Asks what time it is, then turns the app to Night or Day for this visit and shows books for it. */
function TimeOfDay() {
  const hydrated = useHydrated();
  if (!hydrated) return <VibePicker />;
  return (
    <Suspense fallback={<VibePicker />}>
      <ModeVibePicker />
    </Suspense>
  );
}

function ModeVibePicker() {
  const { offerNightShift, help } = useModeChoice();
  return (
    <>
      <VibePicker onPick={(mood) => offerNightShift(timeForMood[mood])} />
      {help}
    </>
  );
}

/** The two vibes, and books for the one picked. */
function VibePicker({ onPick }: { readonly onPick?: (mood: Mood) => void }) {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, pickMood] = useWorldMood();
  return (
    <Stack gap="6">
      <Stack gap="3">
        <BouncyHeading
          level={2}
          letter={(letter) => (
            <Text role="heading" style={styles.asking}>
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
              onPick={() => {
                pickMood(kind);
                onPick?.(kind);
              }}
            />
          ))}
        </Inline>
      </Stack>

      {mood && (
        <ShelfRow
          name={moods[mood].vibe}
          title={
            <GlowHeading level="2" size="md">
              {moods[mood].icon} {moods[mood].vibe}
            </GlowHeading>
          }
          beside={
            <Link href={{ pathname: '/library', params: { mood } }} asChild>
              <Button variant="ghost" tone="accent" size="sm" style={styles.seeAll}>
                See all
              </Button>
            </Link>
          }
          books={stories
            .filter((story) => story.mood === mood)
            .slice(0, shelfPeek)
            .map((story) => ({ story }))}
        />
      )}
    </Stack>
  );
}

/** The child's own character says hello, once they have made one. */
function Greeting() {
  const hydrated = useHydrated();
  if (!hydrated) return null;
  return (
    <Suspense fallback={null}>
      <Hello />
    </Suspense>
  );
}

function Hello() {
  const { name } = useSuspense(getReaderSettings);
  const { made } = useSuspense(getAvatarLook);
  if (!made) return null;
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <MyHero show="face" size={84} />
      <GlowHeading level="2" size="md" style={styles.shrink}>
        {name ? `Hi, ${name}!` : 'Hi there!'}
      </GlowHeading>
    </Inline>
  );
}

/**
 * The way into the grown-ups' settings. A quiet dot asks for a look when the story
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
        accessibilityLabel={alert ? 'Account settings: new notes to read' : undefined}
      >
        {alert ? '⚙️ Account settings ●' : '⚙️ Account settings'}
      </Button>
    </Link>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  // Side by side where both fit, one under the other on a phone.
  hero: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 36 },
  // On a laptop the covers end level with the picture, above its arrows.
  level: { alignItems: 'flex-end' },
  clearOfControls: { paddingBottom: underPicture },
  half: { flexGrow: 1, flexShrink: 1, flexBasis: 300 },
  stories: { gap: 48 },
  // From a wider start than the pictures, so the three buttons stay on one line on a laptop.
  pitch: { flexBasis: fluid(300, 37, 444), gap: fluid(18, 1.4, 26) },
  // As large as the other bands' headings.
  asking: { fontSize: fluid(32, 2.4, 44), lineHeight: fluid(42, 3.1, 56) },
  headline: { fontSize: fluid(46, 4.2, 76), lineHeight: fluid(54, 4.8, 86) },
  line: {
    fontSize: fluid(18, 1.35, 25),
    lineHeight: fluid(27, 2, 37),
    maxWidth: fluid(440, 34, 620),
  },
  seeAll: { alignSelf: 'center' },
  center: { textAlign: 'center' },
});
