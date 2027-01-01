import { useController, useSuspense } from '@data-client/react';
import { Button, Card, Heading, Inline, Stack, Text, Tooltip } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link, Stack as Screen } from 'expo-router';
import { Suspense } from 'react';
import { StyleSheet, View } from 'react-native';

import { getArcade, saveArcade } from '@/games/arcade';
import { gradeLabel, grades, type Grade } from '@/games/content';
import { games, type GameInfo } from '@/games/games';
import { paintedPages } from '@/reader/paintedPages';
import { mightHear } from '@/reading/listen';
import { getVocab, saveVocab, startLevel, vocabValues } from '@/reading/vocab';
import { withTitle } from '@/reading/withTitle';
import { icyLine, playful, storybook } from '@/theme/palette';
import { Choices } from '@/ui/Choices';
import { SkyPage } from '@/ui/Page';
import { Livens } from '@/ui/Livens';
import { PageTitle } from '@/ui/PageTitle';
import { asSentence, ReadToMe } from '@/ui/ReadToMe';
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
          <PageTitle cute>🕹️ Star Arcade</PageTitle>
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
        {/* On the smallest phones the last grade goes under the others. */}
        <View style={styles.grades}>
          <Choices
            label="Grade"
            options={grades.map((grade) => ({ value: String(grade), text: gradeLabel(grade) }))}
            value={String(arcade.grade)}
            onChange={(value) => pickGrade(Number(value) as Grade)}
          />
        </View>
      </Inline>
      <Stack gap="3">
        <Livens round={999} style={styles.words}>
          <Link href="/words" asChild>
            <Button tone="accent" variant="soft" size="lg">
              ⭐ My word stars
            </Button>
          </Link>
        </Livens>
        <LearnCard />
        {forGrade.map((game) => (
          <Machine key={game.id} game={game} canPlay={!game.listens || canListen} />
        ))}
      </Stack>
    </Stack>
  );
}

/** How a wide card lights up when it is pointed at. */
const lights = { round: 24, grow: 1.012, light: '#c9b6ff' } as const;

const foxCover = paintedPages.get('fox-cub-who-followed-the-moon')![0]!;
const learnBlurb = 'Pick a book and learn its words!';

/** The way into learning with a book, bigger than the games: it holds the whole library. */
function LearnCard() {
  return (
    <Inline gap="3" align="center" wrap="nowrap">
      <Livens {...lights} style={styles.grow}>
        <Link href="/learn" asChild>
          <Card
            interactive="true"
            padding="4"
            radius="lg"
            style={StyleSheet.flatten([styles.machine, styles.learn])}
          >
            <Inline gap="4" align="center" wrap="wrap">
              <Image source={foxCover} contentFit="cover" alt="" style={styles.cover} />
              <Stack gap="1" style={styles.about}>
                <Heading level="2" size="sm" style={styles.title}>
                  📖 Learn with a book
                </Heading>
                <Text role="bodySm" style={styles.blurb}>
                  {learnBlurb}
                </Text>
              </Stack>
            </Inline>
          </Card>
        </Link>
      </Livens>
      <ReadToMe size="small" text={`Learn with a book. ${learnBlurb}`} />
    </Inline>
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
      <Inline gap="4" align="center" wrap="wrap">
        <Image
          source={game.host.picture}
          contentFit="contain"
          accessible={false}
          alt=""
          // Only the picture fades on a game this device can't play, so the words stay easy to read.
          style={[styles.host, !canPlay && styles.faded]}
        />
        <Stack gap="1" style={styles.about}>
          <Heading level="2" size="sm" style={styles.title}>
            {game.title}
          </Heading>
          <Text role="bodySm" tone="secondary" style={styles.blurb}>
            {game.blurb}
          </Text>
          <Text role="label" tone="accent" style={styles.friend}>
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
  const hear = <ReadToMe size="small" text={withTitle(game.title, game.blurb)} />;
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
      <Livens {...lights} style={styles.grow}>
        <Link href={{ pathname: '/play', params: { game: game.id } }} asChild>
          {card}
        </Link>
      </Livens>
      {hear}
    </Inline>
  );
}

const styles = StyleSheet.create({
  grades: { flexShrink: 1 },
  // Room for whole words, or they go under the picture, on the smallest phones.
  about: { flexGrow: 1, flexShrink: 1, flexBasis: 100 },
  grow: { flex: 1, flexShrink: 1 },
  off: { borderStyle: 'dashed' },
  faded: { opacity: 0.45 },
  host: { width: 96, height: 96 },
  title: { fontFamily: playful, fontSize: 22, lineHeight: 28 },
  blurb: { fontFamily: playful, fontSize: 16, lineHeight: 22 },
  friend: { fontFamily: playful, fontSize: 15, lineHeight: 20 },
  // The Lullumi line of icy blue and purple light.
  machine: {
    borderWidth: 1.5,
    ...icyLine,
  },
  learn: { borderColor: storybook.gold },
  cover: { width: 72, height: 92, borderRadius: 12 },
  words: { alignSelf: 'flex-start' },
});
