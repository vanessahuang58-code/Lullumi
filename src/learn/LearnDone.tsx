import { useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';

import lumi from '@/assets/games/hosts/lumi.webp';
import { GlowFrame } from '@/games/GlowFrame';
import { Host } from '@/games/Host';
import { Stickers } from '@/modes/Stickers';
import { getTreasure, storySticker } from '@/modes/treasure';
import { buttonGlow } from '@/ui/buttonGlow';
import { PageTitle } from '@/ui/PageTitle';

import { learnLevels, type LevelId } from './levels';

/** The end of a level: a cheer, the child's stickers, and what to try next. */
export function LearnDone({
  book,
  name,
  level,
  onLevel,
  onLevels,
}: {
  readonly book: string;
  readonly name: string;
  readonly level: LevelId;
  readonly onLevel: (level: LevelId) => void;
  readonly onLevels: () => void;
}) {
  const { stickers } = useSuspense(getTreasure);
  const next = learnLevels[learnLevels.findIndex(({ id }) => id === level) + 1];
  return (
    <Stack gap="4">
      <PageTitle back="/learn" backLabel="Pick another book">
        You did it!
      </PageTitle>
      <Host
        host={{ name: 'Lumi', picture: lumi, ask: '' }}
        says={`Hooray, ${name}! You finished the whole book!`}
        happy
      />
      <GlowFrame>
        <Stack gap="5" align="center">
          <Text role="headingSm">📒 My sticker book</Text>
          <Stickers stickers={stickers} fresh={storySticker(book)} />
          <Inline gap="3" justify="center" wrap="wrap">
            {next ? (
              <Button
                tone="accent"
                size="lg"
                style={buttonGlow.bright}
                onPress={() => onLevel(next.id)}
              >
                {`${next.icon} Try ${next.title}`}
              </Button>
            ) : null}
            <Button tone="accent" variant="soft" size="lg" onPress={onLevels}>
              All levels
            </Button>
            <Link href="/learn" asChild>
              <Button tone="accent" variant="soft" size="lg">
                📚 Another book
              </Button>
            </Link>
          </Inline>
        </Stack>
      </GlowFrame>
    </Stack>
  );
}
