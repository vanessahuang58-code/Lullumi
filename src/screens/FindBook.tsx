import { useSuspense } from '@data-client/react';
import { Pressable, SilkProvider, Text } from '@reactive/silk-native';
import { Stack as Screen } from 'expo-router';
import { Suspense, useEffect, useEffectEvent, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { getAccount } from '@/account/session';
import { cutPets } from '@/avatar/art';
import { dashboard } from '@/dashboard/places';
import { AnswerCard } from '@/finder/AnswerCard';
import { findBooks, type Wish } from '@/finder/find';
import { FoundBook } from '@/finder/FoundBook';
import { questions, type Answer } from '@/finder/questions';
import { NightVeil } from '@/modes/NightVeil';
import { getModeSettings } from '@/modes/settings';
import { useModeOf } from '@/modes/useMode';
import { getStickers } from '@/stickers/stickers';
import { stories, type Mood, type Story } from '@/stories/catalog';
import { useLocked } from '@/stories/useLocked';
import { brand, finder, playful, schemeSurfaces } from '@/theme/palette';
import { themes } from '@/theme/themes';
import { ArrowButton } from '@/ui/ArrowButton';
import { Image } from '@/ui/Image';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkButton } from '@/ui/SparkLink';
import { StarIcon } from '@/ui/StarIcon';
import { useGoBack } from '@/ui/useGoBack';
import { useHydrated } from '@/ui/useHydrated';
import { Waiting } from '@/ui/Waiting';
import { fluid } from '@/ui/wide';

/** Three questions a child answers by tapping pictures, then three books that fit. */
export function FindBook() {
  const hydrated = useHydrated();
  return (
    <>
      <Screen.Screen options={{ title: 'Find a book' }} />
      {/* The time of day and the books already read are only known once the page is running. */}
      {hydrated ? (
        <Suspense fallback={<Waiting text="Getting your books…" />}>
          <Finder />
        </Suspense>
      ) : (
        <Waiting text="Getting your books…" />
      )}
    </>
  );
}

/** How long a picked answer glows before the next question comes. */
const showPicked = 550;

/** Starts over when bedtime or morning comes: it has other books and another number of questions. */
function Finder() {
  const mood = useBooksAwake();
  return <Questions key={mood} mood={mood} />;
}

function Questions({ mood }: { readonly mood: Mood | undefined }) {
  const { reads } = useSuspense(getStickers);
  const locked = useLocked();
  // At bedtime every book is a cozy one, so there's nothing to ask about its feeling.
  const asked = mood === 'bedtime' ? questions.filter(({ asks }) => asks !== 'feel') : questions;

  const [step, setStep] = useState(0);
  const [wish, setWish] = useState<Wish>({});
  const [found, setFound] = useState<readonly Story[]>([]);
  const [picked, setPicked] = useState<string>();

  const goTo = (next: number, wanted: Wish) => {
    // Found once, so the three books stay put while the child looks at them.
    if (next >= asked.length) {
      const open = stories.filter(({ id }) => !locked(id));
      setFound(findBooks(open, wanted, { reads, mood }));
    }
    setPicked(undefined);
    setStep(next);
  };
  const question = asked[step];
  const goOn = useEffectEvent(() => {
    if (!question) return;
    const wanted = { ...wish, [question.asks]: picked };
    setWish(wanted);
    goTo(step + 1, wanted);
  });
  /** Goes by the answers before this question; ones the child went back past no longer count. */
  const surprise = () => {
    const before = asked.slice(0, step).map(({ asks }) => [asks, wish[asks]]);
    goTo(asked.length, Object.fromEntries(before));
  };
  useEffect(() => {
    if (picked === undefined) return;
    const timer = setTimeout(goOn, showPicked);
    return () => clearTimeout(timer);
  }, [picked]);

  return (
    <SilkProvider theme={themes.dark}>
      <View style={styles.page}>
        <ScrollView contentContainerStyle={styles.whole}>
          <View style={styles.column}>
            <TopRow
              step={step}
              of={asked.length}
              onBack={step > 0 ? () => goTo(step - 1, wish) : undefined}
            />
            {question ? (
              <>
                <LumiAsks text={question.text} spoken={question.spoken} />
                <Answers
                  label={question.text}
                  answers={question.answers}
                  picked={picked ?? wish[question.asks]}
                  onPick={setPicked}
                />
                <View style={styles.foot}>
                  <SparkButton onPress={surprise}>🎲 Surprise me</SparkButton>
                </View>
              </>
            ) : (
              <Found books={found} />
            )}
          </View>
        </ScrollView>
        <NightVeil />
      </View>
    </SilkProvider>
  );
}

/** A signed-in family gets only the books of the time of day it is, as in the library. */
function useBooksAwake(): Mood | undefined {
  const { signedIn } = useSuspense(getAccount);
  const { choice } = useSuspense(getModeSettings);
  const now = useModeOf()(choice);
  if (!signedIn) return undefined;
  return now === 'night' ? 'bedtime' : 'daytime';
}

/** How far the child is, in stars, and the ways back and out. */
function TopRow({
  step,
  of,
  onBack,
}: {
  readonly step: number;
  readonly of: number;
  readonly onBack: (() => void) | undefined;
}) {
  const leave = useGoBack(dashboard);
  return (
    <View style={styles.top}>
      <View style={styles.stars}>
        {onBack ? <ArrowButton to="previous" label="Go back" onPress={onBack} /> : null}
        <View
          role="img"
          accessibilityLabel={step < of ? `Question ${step + 1} of ${of}` : 'All done'}
          style={styles.stars}
        >
          {Array.from({ length: of }, (_, star) => (
            <View key={star} style={star > step && styles.starAhead}>
              <StarIcon size={34} />
            </View>
          ))}
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        onPress={leave}
        style={styles.close}
      >
        <View style={[styles.cross, { transform: [{ rotate: '45deg' }] }]} />
        <View style={[styles.cross, { transform: [{ rotate: '-45deg' }] }]} />
      </Pressable>
    </View>
  );
}

/** Lumi with what he says in a bubble, and a speaker that reads it. */
function LumiAsks({ text, spoken = text }: { readonly text: string; readonly spoken?: string }) {
  return (
    <View style={styles.asks}>
      <Image source={cutPets.lumi} style={styles.lumi} accessible={false} />
      <View style={styles.bubble}>
        <View style={styles.bubbleTip} />
        <Text
          style={styles.question}
          accessibilityRole="header"
          aria-level={1}
          accessibilityLiveRegion="polite"
        >
          {text}
        </Text>
        <ReadToMe size="small" text={spoken} />
      </View>
    </View>
  );
}

/** Whether a screen lies on its side with room for a row of cards, such as a laptop's. */
function useSideBySide() {
  const { width, height } = useWindowDimensions();
  return width >= 700 && width > height;
}

/** The answers: under each other or in two rows on a screen held upright, else side by side. */
function Answers({
  label,
  answers,
  picked,
  onPick,
}: {
  readonly label: string;
  readonly answers: readonly Answer[];
  readonly picked: string | undefined;
  readonly onPick: (value: string) => void;
}) {
  const across = useSideBySide() ? answers.length : answers.length > 3 ? 2 : 1;
  const rows = Array.from({ length: answers.length / across }, (_, row) =>
    answers.slice(row * across, (row + 1) * across),
  );
  return (
    <View role="radiogroup" accessibilityLabel={label} style={styles.answers}>
      {rows.map((row) => (
        <View
          key={row[0]?.value}
          style={[styles.answerRow, { minHeight: row[0]?.picture ? 112 : 184 }]}
        >
          {row.map((answer) => (
            <AnswerCard
              key={answer.value}
              answer={answer}
              picked={answer.value === picked}
              onPick={() => onPick(answer.value)}
            />
          ))}
        </View>
      ))}
    </View>
  );
}

const atOnce = 3;

/** The books found, three at a time, best first. */
function Found({ books }: { readonly books: readonly Story[] }) {
  const across = useSideBySide();
  const [from, setFrom] = useState(0);
  const shown = books.slice(from, from + atOnce);
  const next = from + atOnce < books.length ? from + atOnce : 0;
  return (
    <>
      <LumiAsks
        text="I found these for you!"
        spoken={`I found these for you! ${shown.map(({ title }) => title).join('. ')}.`}
      />
      <View style={[styles.found, across && styles.foundAcross]}>
        {shown.map((story) => (
          <FoundBook key={story.id} story={story} stacked={across} />
        ))}
      </View>
      <View style={styles.foot}>
        <SparkButton onPress={() => setFrom(next)}>🔄 Show me more</SparkButton>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: brand.skyVeil.dark },
  whole: { flexGrow: 1, alignItems: 'center' },
  column: {
    flexGrow: 1,
    width: '100%',
    maxWidth: fluid(560, 80, 1080),
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
  },
  stars: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  starAhead: { opacity: 0.3 },
  close: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: brand.barGlass,
    borderWidth: 2,
    borderColor: brand.silverEdge,
  },
  cross: {
    position: 'absolute',
    width: 22,
    height: 4,
    borderRadius: 2,
    backgroundColor: brand.moonlight,
  },
  asks: { flexDirection: 'row', alignItems: 'flex-end', gap: 6, marginTop: 6, marginBottom: 18 },
  lumi: { width: fluid(72, 25, 120), aspectRatio: 1 },
  bubble: {
    flexShrink: 1,
    flexGrow: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
    paddingVertical: 14,
    paddingLeft: 18,
    paddingRight: 12,
    borderRadius: 26,
    backgroundColor: finder.bubble,
    boxShadow: `0 0 22px ${brand.starGlow}`,
  },
  bubbleTip: {
    position: 'absolute',
    left: -7,
    bottom: 20,
    width: 18,
    height: 18,
    borderRadius: 3,
    backgroundColor: finder.bubble,
    transform: [{ rotate: '45deg' }],
  },
  question: {
    flex: 1,
    fontFamily: playful,
    fontSize: fluid(25, 2.4, 36),
    lineHeight: fluid(30, 2.9, 44),
    fontWeight: 600,
    color: schemeSurfaces.light.textPrimary,
  },
  answers: { flexGrow: 1, flexShrink: 0, gap: 14, maxHeight: 760 },
  answerRow: { flexGrow: 1, flexBasis: 0, flexDirection: 'row', gap: 14 },
  foot: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  found: { gap: 14 },
  foundAcross: { flexDirection: 'row' },
});
