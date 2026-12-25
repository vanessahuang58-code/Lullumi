import { a11yState, Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { SignUpButton } from '@/account/SignUpButton';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, stories, type Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { GlowHeading } from '@/ui/GlowHeading';
import { Glass } from '@/ui/Glass';
import { SkyPage } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

import { HomeSlides } from './HomeSlides';
import { HomeStarter } from './HomeStarter';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

export function Home() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, setMood] = useState<Mood>();

  return (
    <SkyPage>
      <Stack gap="6">
        <View style={styles.top}>
          <View style={styles.show}>
            <HomeSlides />
          </View>
          <View style={styles.starter}>
            <HomeStarter />
          </View>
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
          <Link href="/library" asChild>
            <Button tone="accent" variant="soft" size="lg">
              📚 My library
            </Button>
          </Link>
        </Inline>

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
              <SignUpButton />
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
  // Side by side where both fit, so the idea box is on the first screenful of a laptop too.
  top: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 20 },
  show: { flexGrow: 1, flexShrink: 1, flexBasis: 380 },
  starter: { flexGrow: 1, flexShrink: 1, flexBasis: 300 },
  srOnly: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 1,
    height: 1,
    overflow: 'hidden',
    opacity: 0,
  },
  vibe: { flexGrow: 1, flexBasis: 280, borderWidth: 2, borderColor: 'transparent' },
  picked: { borderColor: brand.honey },
  vibeIcon: { fontSize: 36, lineHeight: 44 },
  shrink: { flexShrink: 1 },
  center: { textAlign: 'center' },
});
