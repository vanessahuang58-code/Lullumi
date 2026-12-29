import { a11yState, Button, Card, Heading, Inline, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { useSuspense } from '@data-client/react';
import { Link } from 'expo-router';
import { Suspense, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import hero from '@/assets/brand/home/hero.webp';
import { accountsReady, getAccount } from '@/account/session';
import { getSafetyLog, needsGrownUp } from '@/safety/safetyNotes';
import { Bookshelf } from '@/stories/Bookshelf';
import { moodList, moods, moodsOf, stories, type Mood } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { Page } from '@/ui/Page';
import { useHydrated } from '@/ui/useHydrated';

/** At most this many books show on the home page; "See all" opens the rest. */
const shelfPeek = 8;

export function Home() {
  // Nothing is picked at first, so the page offers the two vibes and no stories yet.
  const [mood, setMood] = useState<Mood>();

  return (
    <Page>
      <Stack gap="6">
        <AccountBar />
        <View style={styles.hero}>
          <Image
            source={hero}
            style={styles.heroArt}
            contentFit="cover"
            accessibilityLabel="Lumi the fox reads a glowing storybook on the clouds under the moon."
          />
          {/* The picture already shows the name and promise; these keep them for screen readers and search. */}
          <View style={styles.srOnly} testID="sr-only">
            <Heading level="1" size="xl">
              Lullumi
            </Heading>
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

        <Stack gap="3">
          <Heading level="2" size="md">
            What time is it?
          </Heading>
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
              <Heading level="2" size="md">
                {moods[mood].icon} {moods[mood].vibe}
              </Heading>
              <Link href={{ pathname: '/library', params: { mood } }} asChild>
                <Button variant="ghost" tone="accent" size="sm">
                  See all
                </Button>
              </Link>
            </Inline>
            <Bookshelf
              stories={stories.filter((s) => moodsOf(s).includes(mood)).slice(0, shelfPeek)}
              mood={mood}
            />
          </Stack>
        )}

        <Inline justify="center" align="center" gap="2" wrap="wrap">
          <GrownUpsLink />
          <Link href="/privacy" asChild>
            <Button variant="ghost" tone="neutral" size="sm">
              Privacy policy
            </Button>
          </Link>
        </Inline>
      </Stack>
    </Page>
  );
}

/**
 * Sign up and log in for grown-ups, at the top of the front page. Who is
 * signed in is only read once the page runs.
 */
function AccountBar() {
  const hydrated = useHydrated();
  if (!accountsReady) return null;
  return (
    <Inline gap="2" justify="end" align="center" wrap="wrap">
      {hydrated ? (
        <Suspense fallback={<SignUpLinks />}>
          <SignedInOr />
        </Suspense>
      ) : (
        <SignUpLinks />
      )}
    </Inline>
  );
}

function SignedInOr() {
  const account = useSuspense(getAccount);
  if (!account.signedIn) return <SignUpLinks />;
  if (!account.consented)
    return (
      <Link href="/signup" asChild>
        <Button tone="accent" variant="soft" size="sm">
          Finish signing up
        </Button>
      </Link>
    );
  return (
    <Link href="/grown-ups" asChild>
      <Button variant="ghost" tone="neutral" size="sm">
        👋 Your account
      </Button>
    </Link>
  );
}

function SignUpLinks() {
  return (
    <>
      <Link href="/login" asChild>
        <Button variant="ghost" tone="neutral" size="sm">
          Log in
        </Button>
      </Link>
      <Link href="/signup" asChild>
        <Button tone="accent" variant="soft" size="sm">
          Sign up free
        </Button>
      </Link>
    </>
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
  hero: { width: '100%', maxWidth: 620, alignSelf: 'center', borderRadius: 28, overflow: 'hidden' },
  // The picture is 1228 × 1281.
  heroArt: { width: '100%', aspectRatio: 1228 / 1281 },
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
});
