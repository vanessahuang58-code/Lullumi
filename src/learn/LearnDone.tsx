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
import { SparkLink } from '@/ui/SparkLink';

import { learnLevels, type LevelId } from './levels';

/** The end of a level: a cheer, the stickers it earned, and what to try next. */
export function LearnDone({
  earned,
  name,
  level,
  onLevel,
  onLevels,
}: {
  readonly earned: Earned;
  readonly name: string;
  readonly level: LevelId;
  readonly onLevel: (level: LevelId) => void;
  readonly onLevels: () => void;
}) {
  const words = stickerWords.en;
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
          <Inline gap="3" align="center" justify="center" wrap="nowrap">
            <Text role="headingSm" style={styles.earned}>
              {words.earned[earned]}
            </Text>
            <ReadToMe size="small" text={words.earned[earned]} />
          </Inline>
          {earned === 'tryAloud' ? null : (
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
