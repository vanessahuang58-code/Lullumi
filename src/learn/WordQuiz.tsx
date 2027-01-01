import { useController, useSuspense } from '@data-client/react';
import { Button, Heading, Inline, Stack } from '@reactive/silk-native';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import hazel from '@/assets/games/hosts/hazel.webp';
import { GameShell } from '@/games/GameShell';
import { PickMeaning } from '@/games/MeaningMatch';
import { meaningRound } from '@/games/rounds';
import { useRound } from '@/games/useRound';
import { ClawMachine } from '@/modes/ClawMachine';
import { readerWords } from '@/reader/readerWords';
import { wonRound } from '@/reading/vocab';
import { winSticker } from '@/stickers/stickers';
import { buttonGlow } from '@/ui/buttonGlow';
import { ReadToMe } from '@/ui/ReadToMe';

import { getLearning, winPrize } from './progress';

const game = {
  title: 'New words quiz',
  host: { name: 'Hazel', picture: hazel, ask: 'What does this word mean? Pick one!' },
};

/** What the end of a round says, by how it went. */
const endings = {
  prize: 'You know your new words! Pick your prize.',
  won: 'You know your new words! You already have the prize from this book.',
  close: 'So close! Play again to win a prize.',
} as const;

/** The quiz after a book, on the new words it taught. All right wins the book's prize, once. */
export function WordQuiz({
  book,
  words,
  onDone,
  onLevels,
}: {
  readonly book: string;
  readonly words: readonly string[];
  readonly onDone: () => void;
  readonly onLevels: () => void;
}) {
  const ctrl = useController();
  const { prizes } = useSuspense(getLearning);
  // Kept from the start, so the prize stays in view once it is won.
  const [hasPrize] = useState(prizes.includes(book));
  const round = useRound(() => meaningRound(words), { words: true });
  const { question } = round;
  if (question) {
    return (
      <GameShell
        onBack={onLevels}
        game={game}
        at={round.at}
        of={round.of}
        feedback={round.feedback}
      >
        <PickMeaning round={round} question={question} />
      </GameShell>
    );
  }
  const won = wonRound(round.stars ?? 0, round.of);
  const ending = endings[!won ? 'close' : hasPrize ? 'won' : 'prize'];
  return (
    <GameShell onBack={onLevels} game={game} at={round.of} of={round.of}>
      <Stack gap="5" align="center">
        <Inline gap="3" align="center" justify="center" wrap="nowrap">
          <Heading level="2" size="md" style={styles.ending}>
            {ending}
          </Heading>
          <ReadToMe size="small" text={ending} />
        </Inline>
        {won && !hasPrize ? (
          <ClawMachine
            words={readerWords.en.claw}
            onWon={(friend) => {
              void ctrl.fetch(winSticker, friend);
              void ctrl.fetch(winPrize, { book });
            }}
          />
        ) : null}
        <Inline gap="3" justify="center" wrap="wrap">
          {won ? null : (
            <Button tone="accent" size="lg" style={buttonGlow.bright} onPress={round.again}>
              ↺ Play again
            </Button>
          )}
          <Button tone="accent" variant={won ? 'solid' : 'soft'} size="lg" onPress={onDone}>
            All done →
          </Button>
        </Inline>
      </Stack>
    </GameShell>
  );
}

const styles = StyleSheet.create({ ending: { flexShrink: 1, textAlign: 'center' } });
