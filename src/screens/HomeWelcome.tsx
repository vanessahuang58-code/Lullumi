import { a11yState, Button, Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import choose from '@/assets/brand/home/welcome/choose.webp';
import friends from '@/assets/brand/home/welcome/friends.webp';
import hero from '@/assets/brand/home/welcome/hero.webp';
import openABook from '@/assets/brand/home/welcome/open-a-book.webp';
import { firstQuestions, howItWorks, promises } from '@/info/content';
import { brand } from '@/theme/palette';
import { Band } from '@/ui/Band';

/** The character maker's whole screen, so it needs the most room. */
const heroShape = 3 / 2;

/** One picture per step of `howItWorks`, in the same order. */
const stepPictures = [
  {
    source: hero,
    label:
      'The character maker: a girl and her purple cat beside rows of looks, skin tones, hair, outfits and companions to pick.',
  },
  { source: openABook, label: 'The friends read a book together in a blanket fort.' },
  { source: choose, label: 'The friends point the way from a flying boat.' },
] as const;

/** What a family new to Lullumi wants to know, below the stories on the home page. */
export function HomeWelcome() {
  return (
    <>
      <Section ground="cream" title="How a Lullumi story works">
        <View style={styles.row}>
          {howItWorks.map(({ title, text }, at) => {
            const { source, label } = stepPictures[at]!;
            return (
              <View key={title} style={at === 0 ? styles.heroStep : styles.step}>
                <Image
                  source={source}
                  style={at === 0 ? styles.heroArt : styles.stepArt}
                  contentFit="cover"
                  accessibilityLabel={label}
                />
                <View style={at === 0 && styles.heroWords}>
                  <Point title={title} text={text} />
                </View>
              </View>
            );
          })}
        </View>
      </Section>

      <Band ground="day">
        <View style={styles.friends}>
          <Image
            source={friends}
            style={styles.friendsArt}
            contentFit="cover"
            accessibilityLabel="Dream the bunny, Lumi the fox, Nova the cat and Luna the wolf pup wave from a balloon basket."
          />
          <View style={styles.friendsWords}>
            <Heading level="2" size="lg">
              Friends who come along
            </Heading>
            <Text role="body">
              Lumi, Luna, Dream, Nova and the rest of the crew have stories of their own.
            </Text>
            <Inline>
              <Link href="/crew" asChild>
                <Button tone="accent" size="lg">
                  Meet the companions
                </Button>
              </Link>
            </Inline>
          </View>
        </View>
      </Band>

      <Section ground="navy" title="Made so parents can relax">
        <View style={styles.row}>
          {promises.map(({ title, text }) => (
            <View key={title} style={styles.promise}>
              <Point title={title} text={text} />
            </View>
          ))}
        </View>
      </Section>

      <Section ground="violet" title="Parents ask">
        {firstQuestions.map((asked, at) => (
          <Question key={asked.question} {...asked} startOpen={at === 0} />
        ))}
        <Inline>
          <Link href="/contact" asChild>
            <Button variant="soft" tone="accent" size="md">
              More questions
            </Button>
          </Link>
        </Inline>
      </Section>
    </>
  );
}

function Section({
  ground,
  title,
  children,
}: {
  readonly ground: ComponentProps<typeof Band>['ground'];
  readonly title: string;
  readonly children: ReactNode;
}) {
  return (
    <Band ground={ground}>
      <Heading level="2" size="lg">
        {title}
      </Heading>
      {children}
    </Band>
  );
}

/** One question; pressing it shows or hides its answer. */
function Question({
  question,
  answer,
  startOpen,
}: {
  readonly question: string;
  readonly answer: string;
  readonly startOpen: boolean;
}) {
  const [open, setOpen] = useState(startOpen);
  return (
    <View style={styles.question}>
      <Pressable
        accessibilityRole="button"
        {...a11yState({ expanded: open })}
        onPress={() => setOpen((was) => !was)}
        style={styles.ask}
      >
        <Text role="label" style={styles.askWords}>
          {question}
        </Text>
        <Text role="label" accessible={false} aria-hidden>
          {open ? '−' : '+'}
        </Text>
      </Pressable>
      {open ? (
        <Text role="body" tone="secondary">
          {answer}
        </Text>
      ) : null}
    </View>
  );
}

function Point({ title, text }: { readonly title: string; readonly text: string }) {
  return (
    <Stack gap="1">
      <Heading level="3" size="sm">
        {title}
      </Heading>
      <Text role="body" tone="secondary">
        {text}
      </Text>
    </Stack>
  );
}

const styles = StyleSheet.create({
  // Side by side where they fit, one under another on a phone.
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 28 },
  heroStep: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 28,
    rowGap: 10,
  },
  heroArt: {
    flexGrow: 3,
    flexShrink: 1,
    flexBasis: 280,
    maxWidth: 700,
    aspectRatio: heroShape,
    borderRadius: 24,
  },
  heroWords: { flexGrow: 1, flexShrink: 1, flexBasis: 240 },
  step: { flexGrow: 1, flexShrink: 1, flexBasis: 280, gap: 10 },
  stepArt: { width: '100%', aspectRatio: 1.6, borderRadius: 20 },
  friends: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 28 },
  friendsArt: { flexGrow: 1, flexShrink: 1, flexBasis: 280, aspectRatio: 1.57, borderRadius: 24 },
  friendsWords: { flexGrow: 1, flexShrink: 1, flexBasis: 280, gap: 8 },
  promise: { flexGrow: 1, flexShrink: 1, flexBasis: 360 },
  question: { borderBottomWidth: 1, borderColor: brand.violetGlow, paddingBottom: 12 },
  ask: { flexDirection: 'row', alignItems: 'center', minHeight: 48, gap: 12 },
  askWords: { flexGrow: 1, flexShrink: 1, fontSize: 18, lineHeight: 26 },
});
