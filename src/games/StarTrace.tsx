import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { useEffect, useRef, useState } from 'react';
import { StyleSheet, View, type ViewStyle, type GestureResponderEvent } from 'react-native';

import twinkle from '@/assets/sounds/twinkle.mp3';
import { say } from '@/reading/speech';
import { wordToRead } from '@/theme/palette';

import { GameShell, RoundDone } from './GameShell';
import type { GameInfo } from './games';
import { playClip } from './sounds';
import { traceRound, type StarPoint, type TraceLetter } from './traceLetters';
import { useRound } from './useRound';

/** Widest the constellation gets, so it fits a phone with room to spare. */
const maxBox = 300;

/**
 * Star Trace: a letter drawn as a constellation. The child traces from star to
 * star (or taps them in order); each star chimes, and the finished letter
 * lights up with its sound and a picture.
 */
export function StarTrace({ game }: { readonly game: GameInfo }) {
  const round = useRound(() => traceRound());
  const letter = round.question;
  if (!letter) {
    return (
      <GameShell game={game} at={round.of} of={round.of}>
        <RoundDone stars={round.stars ?? 0} onAgain={round.again} />
      </GameShell>
    );
  }
  return (
    <GameShell game={game} at={round.at} of={round.of} feedback={round.feedback}>
      <Stack gap="4" align="center">
        <Constellation key={round.at} letter={letter} onDone={round.correct} />
        <Inline gap="3" align="center" justify="center" wrap="wrap">
          <Text role="headingXl" style={[styles.big, wordToRead]}>
            {letter.sound.letters}
          </Text>
          {round.cheering ? (
            <Text role="headingXl" style={styles.big} accessibilityLabel={letter.sound.like}>
              {letter.picture}
            </Text>
          ) : null}
          <HearLetter letter={letter} />
        </Inline>
      </Stack>
    </GameShell>
  );
}

/** Plays the letter's sound, then the word that starts with it: “sss… sun”. */
function HearLetter({ letter }: { readonly letter: TraceLetter }) {
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <Button
      tone="accent"
      variant="soft"
      size="lg"
      accessibilityLabel={`Hear ${letter.sound.letters}, like ${letter.sound.like}`}
      onPress={() => {
        clearTimeout(timer.current);
        playClip(letter.sound.clip);
        timer.current = setTimeout(() => say(letter.sound.like), 900);
      }}
    >
      {`🔊 ${letter.sound.letters}… ${letter.sound.like}`}
    </Button>
  );
}

/** The letter's stars and the lines between them, lit up as the child reaches each star. */
function Constellation({
  letter,
  onDone,
}: {
  readonly letter: TraceLetter;
  readonly onDone: () => void;
}) {
  const [size, setSize] = useState(0);
  // Every star in writing order, with where its stroke starts.
  const stars = letter.strokes.flatMap((stroke, s) =>
    stroke.map((point, i) => ({ point, stroke: s, first: i === 0 })),
  );
  const [reached, setReached] = useState(0);
  const next = useRef(0);

  function place([x, y]: StarPoint) {
    return { x: (x / 100) * size, y: (y / 100) * size };
  }

  function touch(event: GestureResponderEvent) {
    const star = stars[next.current];
    if (!star || size <= 0) return;
    const { x, y } = place(star.point);
    const dx = event.nativeEvent.locationX - x;
    const dy = event.nativeEvent.locationY - y;
    if (Math.hypot(dx, dy) > Math.max(28, size * 0.11)) return;
    next.current += 1;
    setReached(next.current);
    playClip(twinkle);
    if (next.current === stars.length) onDone();
  }

  const lines = stars.flatMap((star, i) => {
    const from = stars[i - 1];
    if (!from || star.first) return [];
    const a = place(from.point);
    const b = place(star.point);
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    return [
      {
        key: i,
        lit: i < reached,
        style: {
          left: (a.x + b.x) / 2 - length / 2,
          top: (a.y + b.y) / 2 - lineWidth / 2,
          width: length,
          transform: [{ rotate: `${Math.atan2(b.y - a.y, b.x - a.x)}rad` }],
        },
      },
    ];
  });

  return (
    <View
      style={styles.box}
      onLayout={(event) =>
        setSize(Math.min(maxBox, event.nativeEvent.layout.width, event.nativeEvent.layout.height))
      }
      onStartShouldSetResponder={() => true}
      onMoveShouldSetResponder={() => true}
      onResponderTerminationRequest={() => false}
      onResponderGrant={touch}
      onResponderMove={touch}
      accessibilityLabel={`Trace the letter ${letter.sound.letters}`}
    >
      {size > 0 ? (
        <>
          {lines.map((line) => (
            <View
              key={line.key}
              pointerEvents="none"
              style={[styles.line, line.lit ? styles.lineLit : null, line.style]}
            />
          ))}
          {stars.map((star, i) => {
            const { x, y } = place(star.point);
            const done = i < reached;
            const isNext = i === reached;
            const r = isNext ? 13 : 9;
            return (
              <View
                key={i}
                pointerEvents="none"
                style={[
                  styles.star,
                  done ? styles.starLit : isNext ? styles.starNext : null,
                  { left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r },
                ]}
              />
            );
          })}
        </>
      ) : null}
    </View>
  );
}

const lineWidth = 8;

const styles = StyleSheet.create({
  box: {
    width: '100%',
    maxWidth: maxBox,
    aspectRatio: 1,
    cursor: 'pointer',
    userSelect: 'none',
    // Or a finger that traces down also scrolls the page, and the stars slide away from it.
    touchAction: 'none',
  } as ViewStyle,
  line: {
    position: 'absolute',
    height: lineWidth,
    borderRadius: lineWidth / 2,
    backgroundColor: 'rgba(140, 134, 216, 0.35)',
  },
  lineLit: {
    backgroundColor: 'rgb(255, 217, 106)',
    boxShadow: '0 0 12px 3px rgba(255, 217, 106, 0.7)',
  },
  star: { position: 'absolute', backgroundColor: 'rgb(140, 134, 216)' },
  // The star to reach next: white with a purple ring, so it shows on day and night pages.
  starNext: {
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: 'rgb(111, 100, 246)',
    boxShadow: '0 0 16px 6px rgba(150, 140, 255, 0.8)',
  },
  // Gold is kept for stars.
  starLit: {
    backgroundColor: 'rgb(255, 196, 61)',
    boxShadow: '0 0 12px 4px rgba(255, 210, 110, 0.9)',
  },
  big: { fontSize: 56, lineHeight: 68 },
});
