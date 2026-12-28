import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import bookCover from '@/assets/books/fox-cub-who-followed-the-moon/page-01.webp';
import { getArcade, saveArcade } from '@/games/arcade';
import { gradeLabel, grades, type Grade } from '@/games/content';
import { games, type GameInfo } from '@/games/games';
import { mightHear } from '@/reading/listen';
import { getVocab, saveVocab, startLevel, vocabValues } from '@/reading/vocab';
import { Choices } from '@/ui/Choices';
import { SkyPage } from '@/ui/Page';
import { PageTitle } from '@/ui/PageTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { Glass } from '@/ui/Glass';
import { Waiting } from '@/ui/Waiting';
import { useHydrated } from '@/ui/useHydrated';

/** The Star Arcade: short reading games that earn stars, picked by the child's grade. */
export function Arcade() {
  const hydrated = useHydrated();
  return (
    <SkyPage wide>
      <Screen.Screen options={{ title: 'Star Arcade' }} />
      <Glass>
        <Stack gap="5">
          <PageTitle>🕹️ Star Arcade</PageTitle>
          {/* The grade and stars are saved on the device, so they wait for the page to run. */}
          {hydrated ? (
            <Suspense fallback={<Waiting text="Opening the arcade…" />}>
              <Machines />
            </Suspense>
          ) : (
            <Waiting text="Opening the arcade…" />
          )}
        </Stack>
      </Glass>
    </SkyPage>
  );
}

function Machines() {
  const arcade = useSuspense(getArcade);
  const ctrl = useController();
  const vocab = useSuspense(getVocab);
  function pickGrade(grade: Grade) {
    void ctrl.fetch(saveArcade, { grade, stars: arcade.stars });
    // A new grade starts the word games over at that grade's words.
    void ctrl.fetch(saveVocab, { ...vocabValues(vocab), level: startLevel(grade), wins: 0 });
  }
  const forGrade = games.filter((game) => game.grades.includes(arcade.grade));
  // Only whether the browser can listen on the device at all: asking whether its
  // English listener is downloaded waits until the child opens the game.
  const canListen = mightHear();
  return (
    <Stack gap="5">
      <Inline gap="3" align="end" justify="between" wrap="wrap">
        <Text role="headingSm" accessibilityLabel={`${arcade.stars} stars`}>
          {`⭐ ${arcade.stars}`}
        </Text>
        <Choices
          label="Grade"
          options={grades.map((grade) => ({ value: String(grade), text: gradeLabel(grade) }))}
          value={String(arcade.grade)}
          onChange={(value) => pickGrade(Number(value) as Grade)}
        />
      </Inline>
      <Stack gap="3">
        <Link href="/words" asChild>
          <Button tone="accent" variant="soft" size="lg" style={styles.words}>
            ⭐ My word stars
          </Button>
        </Link>
        <Inline gap="2" align="start" wrap="nowrap">
          <View style={styles.learnLink}>
            {' '}
            <Link href={'/learn' as '/arcade'} asChild>
              <Card
                interactive="true"
                padding="4"
                radius="lg"
                style={StyleSheet.flatten([styles.machine, styles.learn])}
              >
                <Inline gap="4" align="center" wrap="nowrap">
                  <Image source={bookCover} contentFit="cover" alt="" style={styles.cover} />
                  <Stack gap="1" style={styles.shrink}>
                    <Heading level="2" size="md">
                      📖 Learn with a book
                    </Heading>
                    <Text role="body">
                      Pick a book you love. Say it after us, then read it all by yourself!
                    </Text>
                    <Text role="label" tone="accent">
                      First book: The Fox Cub Who Followed the Moon
                    </Text>
                  </Stack>
                </Inline>
              </Card>
            </Link>
          </View>
          <ReadToMe
            size="small"
            text="Learn with a book. Pick a book you love. Say it after us, then read it all by yourself!"
          />
        </Inline>
        {forGrade.map((game) => (
          <Machine key={game.id} game={game} canPlay={!game.listens || canListen} />
        ))}
      </Stack>
    </Stack>
  );
}

function Machine({ game, canPlay }: { readonly game: GameInfo; readonly canPlay: boolean }) {
  const card = (
    <Card
      interactive={canPlay ? 'true' : undefined}
      padding="4"
      radius="lg"
      // A link passes its style on to the card, and links take only one style object.
      style={StyleSheet.flatten([styles.machine, !canPlay && styles.off])}
    >
      <Inline gap="4" align="center" wrap="nowrap">
        <Image
          source={game.host.picture}
          contentFit="contain"
          accessible={false}
          alt=""
          // Only the picture fades on a game this device can't play, so the words stay easy to read.
          style={[styles.host, !canPlay && styles.faded]}
        />
        <Stack gap="1" style={styles.shrink}>
          <Heading level="2" size="sm">
            {game.title}
          </Heading>
          <Text role="bodySm" tone="secondary">
            {game.blurb}
          </Text>
          <Text role="label" tone="accent">
            {`${game.icon} with ${game.host.name}`}
          </Text>
          {canPlay ? null : (
            <Text role="label" tone="secondary">
              Needs Chrome on a computer for now
            </Text>
          )}
        </Stack>
      </Inline>
    </Card>
  );
  // The speaker sits beside the card, since a tap on the card opens the game.
  const hear = (
    <ReadToMe
      size="small"
      text={`${game.title}${/[.!?]$/.test(game.title) ? '' : '.'} ${game.blurb}`}
    />
  );
  if (!canPlay) {
    return (
      <Inline gap="3" align="center" wrap="nowrap">
        <View style={styles.grow}>
          <Tooltip.Root>
            <Tooltip.Trigger>{card}</Tooltip.Trigger>
            <Tooltip.Content>
              <Text role="bodySm">
                This game listens to your child read. It works in Chrome on a computer, where
                listening stays on the device. The iPhone app gets it soon.
              </Text>
            </Tooltip.Content>
          </Tooltip.Root>
        </View>
        {hear}
      </Inline>
    );
  }
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <View style={styles.grow}>
        <Link href={{ pathname: '/play', params: { game: game.id } }} asChild>
          {card}
        </Link>
      </View>
      {hear}
    </Inline>
  );
}

const styles = StyleSheet.create({
  shrink: { flexShrink: 1 },
  grow: { flex: 1, flexShrink: 1 },
  off: { borderStyle: 'dashed' },
  faded: { opacity: 0.45 },
  host: { width: 72, height: 88 },
  // The Lullumi line of icy blue and purple light.
  machine: {
    borderWidth: 1.5,
    borderColor: 'rgba(170, 190, 255, 0.85)',
    boxShadow: '0 0 12px 1px rgba(120, 150, 255, 0.4)',
  },
  learnLink: { flex: 1 },
  learn: { borderColor: '#ffd97a', borderWidth: 2.5 },
  cover: { width: 96, height: 96, borderRadius: 14 },
  words: { alignSelf: 'flex-start' },
});
