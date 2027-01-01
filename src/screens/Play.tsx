import { useSuspense } from '@data-client/react';
import { Button, Heading, Stack } from '@reactive/silk-native';
import { Link, Stack as Screen, useLocalSearchParams } from 'expo-router';
import { Suspense } from 'react';

import { getArcade } from '@/games/arcade';
import { findGame, type GameInfo } from '@/games/games';
import { MeaningMatch } from '@/games/MeaningMatch';
import { SayIt } from '@/games/SayIt';
import { SentenceBuilder } from '@/games/SentenceBuilder';
import { PictureMatch } from '@/games/PictureMatch';
import { SoundPop } from '@/games/SoundPop';
import { SoundSlide } from '@/games/SoundSlide';
import { StarTrace } from '@/games/StarTrace';
import { WordCatch } from '@/games/WordCatch';
import { SkyPage } from '@/ui/Page';
import { Glass } from '@/ui/Glass';
import { Waiting } from '@/ui/Waiting';
import { useHydrated } from '@/ui/useHydrated';

/** Plays one Star Arcade game, named in the address (`?game=`), at the child's grade. */
export function Play() {
  const params = useLocalSearchParams<{ game?: string }>();
  const hydrated = useHydrated();
  const game = hydrated ? findGame(params.game) : undefined;
  return (
    <SkyPage>
      <Screen.Screen options={{ title: game?.title ?? 'Star Arcade' }} />
      <Glass>
        {/* The address and saved grade are only known once the page is running. */}
        {!hydrated ? (
          <Waiting text="Opening the arcade…" />
        ) : game ? (
          <Suspense fallback={<Waiting text="Opening the arcade…" />}>
            <Game game={game} />
          </Suspense>
        ) : (
          <NoGame />
        )}
      </Glass>
    </SkyPage>
  );
}

function Game({ game }: { readonly game: GameInfo }) {
  const { grade } = useSuspense(getArcade);
  // A new grade starts a fresh round.
  switch (game.id) {
    case 'picture-match':
      return <PictureMatch key={grade} game={game} grade={grade} />;
    case 'word-catch':
      return <WordCatch key={grade} game={game} grade={grade} />;
    case 'sound-pop':
      return <SoundPop key={grade} game={game} grade={grade} />;
    case 'sound-slide':
      return <SoundSlide key={grade} game={game} />;
    case 'star-trace':
      return <StarTrace key={grade} game={game} />;
    case 'say-it':
      return <SayIt key={grade} game={game} grade={grade} />;
    case 'sentence-builder':
      return <SentenceBuilder key={grade} game={game} grade={grade} />;
    case 'meaning-match':
      return <MeaningMatch key={grade} game={game} grade={grade} />;
  }
}

function NoGame() {
  return (
    <Stack gap="4" align="center">
      <Heading level="1" size="lg">
        🕹️ Pick a game
      </Heading>
      <Link href="/arcade" asChild>
        <Button tone="accent" size="lg">
          Go to the Star Arcade
        </Button>
      </Link>
    </Stack>
  );
}
