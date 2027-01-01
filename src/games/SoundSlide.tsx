import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type GestureResponderEvent } from 'react-native';

import { say } from '@/reading/speech';
import { wordToRead } from '@/theme/palette';
import { buttonGlow } from '@/ui/buttonGlow';

import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { slideRound, soundsOf } from './slideWords';
import { playClip } from './sounds';
import { useRound } from './useRound';

/** Time between sounds when the child asks to hear them all. */
const soundGapMs = 700;

/**
 * Sound Slide: slide a finger across a word's letters to hear each sound,
 * then pick the picture the sounds make. Words come in families (cat, hat,
 * bat), so only the first sound tells the pictures apart.
 */
export function SoundSlide({ game }: { readonly game: GameInfo }) {
  const round = useRound(() => slideRound());
  const question = round.question;
  if (!question) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  const { answer, choices } = question;
  return (
    <GameShell game={game} at={round.at} of={round.of} feedback={round.feedback}>
      <Stack gap="5" align="center">
        {/* The picture appears in a burst of light once the child picks it. */}
        <View style={styles.halo}>
          {round.cheering ? (
            <Text role="headingXl" style={styles.picture} accessibilityLabel={answer.word}>
              {answer.picture}
            </Text>
          ) : (
            <Text role="headingXl" style={styles.mystery} accessible={false}>
              ✨
            </Text>
          )}
        </View>
        <Slide key={round.at} word={answer.word} />
        <Inline gap="2" justify="center" wrap="wrap">
          {choices.map((choice) => (
            <Button
              key={choice.word}
              tone="accent"
              variant="soft"
              size="lg"
              style={[styles.choice, buttonGlow.bright]}
              disabled={round.cheering}
              accessibilityLabel={`Picture ${choices.indexOf(choice) + 1}`}
              onPress={() => {
                if (choice === answer) {
                  say(answer.word);
                  round.correct();
                  return;
                }
                round.miss(`That one is “${choice.word}”. Slide again and listen!`);
              }}
            >
              <Text role="headingXl" style={styles.choicePicture} accessible={false}>
                {choice.picture}
              </Text>
            </Button>
          ))}
        </Inline>
        {round.canSkip ? (
          <Button variant="ghost" tone="neutral" onPress={round.skip}>
            {`It was “${answer.word}”. Next one →`}
          </Button>
        ) : null}
      </Stack>
    </GameShell>
  );
}

/**
 * A word's letters on a glowing line. Sliding a finger (or the mouse) across
 * them plays each letter's sound as it is reached; a tap plays one sound.
 */
function Slide({ word }: { readonly word: string }) {
  const sounds = soundsOf(word);
  const [width, setWidth] = useState(0);
  const [lit, setLit] = useState<readonly boolean[]>(() => sounds.map(() => false));
  const last = useRef(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function reach(index: number) {
    if (index === last.current) return;
    last.current = index;
    playClip(sounds[index]!.clip);
    setLit((now) => now.map((on, i) => on || i === index));
  }

  function at(event: GestureResponderEvent) {
    if (width <= 0) return;
    const x = event.nativeEvent.locationX;
    reach(Math.min(sounds.length - 1, Math.max(0, Math.floor((x / width) * sounds.length))));
  }

  /** Plays every sound in turn, for children who can't slide yet. */
  function playAll() {
    timers.current.forEach(clearTimeout);
    last.current = -1;
    setLit(sounds.map(() => false));
    timers.current = sounds.map((_, i) => setTimeout(() => reach(i), i * soundGapMs));
  }

  return (
    <Stack gap="3" align="center">
      <View
        style={styles.track}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onMoveShouldSetResponder={() => true}
        onResponderTerminationRequest={() => false}
        onResponderGrant={(event) => {
          last.current = -1;
          at(event);
        }}
        onResponderMove={at}
        accessible={false}
      >
        <View style={styles.rail} pointerEvents="none" />
        {sounds.map((sound, i) => (
          <View key={i} pointerEvents="none" style={[styles.tile, lit[i] ? styles.tileLit : null]}>
            <Text role="headingXl" style={[styles.letter, wordToRead]}>
              {sound.letters}
            </Text>
          </View>
        ))}
      </View>
      <Button tone="accent" variant="soft" size="lg" onPress={playAll}>
        🔊 Hear the sounds
      </Button>
    </Stack>
  );
}

const tileSize = 84;

const styles = StyleSheet.create({
  halo: {
    width: 156,
    height: 156,
    borderRadius: 78,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 236, 180, 0.22)',
    borderWidth: 1.5,
    borderColor: 'rgba(170, 190, 255, 0.85)',
    boxShadow: '0 0 30px 8px rgba(255, 220, 140, 0.4)',
  },
  picture: { fontSize: 84, lineHeight: 104 },
  mystery: { fontSize: 56, lineHeight: 72, opacity: 0.7 },
  track: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 6,
    cursor: 'pointer',
    userSelect: 'none',
  },
  rail: {
    position: 'absolute',
    left: 12,
    right: 12,
    top: '50%',
    height: 8,
    marginTop: -4,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 217, 106, 0.85)',
    boxShadow: '0 0 12px 2px rgba(255, 217, 106, 0.7)',
  },
  tile: {
    width: tileSize,
    height: tileSize,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgb(42, 38, 112)',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    boxShadow: '0 0 12px 2px rgba(255, 255, 255, 0.45)',
  },
  tileLit: {
    backgroundColor: 'rgb(111, 100, 246)',
    boxShadow: '0 0 20px 6px rgba(255, 230, 150, 0.75)',
  },
  letter: { color: '#fff', fontSize: 48, lineHeight: 58 },
  choice: { minWidth: 88, minHeight: 92, paddingHorizontal: 8, justifyContent: 'center' },
  choicePicture: { fontSize: 46, lineHeight: 58 },
});
