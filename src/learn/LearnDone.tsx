import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

import lumi from '@/assets/games/hosts/lumi.webp';
import { GlowFrame } from '@/games/GlowFrame';
import { Host } from '@/games/Host';
import type { Earned } from '@/stickers/stickers';
import { stickerWords } from '@/stickers/words';
import { buttonGlow } from '@/ui/buttonGlow';
import { PageTitle } from '@/ui/PageTitle';
import { ReadToMe } from '@/ui/ReadToMe';
import { StarLit } from '@/streak/StarLit';
import { SparkLink } from '@/ui/SparkLink';

import type { LearnLevel, LevelId } from './levels';

/** The end of a level: a cheer, the stickers it earned, and what to try next. */
export function LearnDone({
  earned,
  stars,
  name,
  next,
  onLevel,
  onLevels,
}: {
  /** Nothing for one more level of the same book, unless it was read out loud. */
  readonly earned: Earned | undefined;
  /** Stars that shine, when this book lit one. */
  readonly stars: number | undefined;
  readonly name: string;
  /** The level to try after this one; none after the last. */
  readonly next: LearnLevel | undefined;
  readonly onLevel: (level: LevelId) => void;
  readonly onLevels: () => void;
}) {
  const words = stickerWords.en;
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
          {earned ? (
            <Inline gap="3" align="center" justify="center" wrap="nowrap">
              <Text role="headingSm" style={styles.earned}>
                {words.earned[earned]}
              </Text>
              <ReadToMe size="small" text={words.earned[earned]} />
            </Inline>
          ) : null}
          <StarLit stars={stars} language="en" />
          {earned === undefined || earned === 'tryAloud' ? null : (
            <Inline justify="center">
              <SparkLink href="/stickers">{words.open}</SparkLink>
            </Inline>
          )}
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

const styles = StyleSheet.create({ earned: { flexShrink: 1, textAlign: 'center' } });
