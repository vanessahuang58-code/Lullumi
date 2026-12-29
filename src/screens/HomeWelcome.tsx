import { a11yState, Button, Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from '@/ui/Image';
import { Link } from 'expo-router';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import choose from '@/assets/brand/home/welcome/choose.webp';
import friends from '@/assets/brand/home/welcome/friends.webp';
import hero from '@/assets/brand/home/welcome/hero.webp';
import readingInTheLeaves from '@/assets/brand/home/welcome/reading-in-the-leaves.webp';
import { firstQuestions, howItWorks, promises } from '@/info/content';
import { FounderStory } from '@/info/FounderStory';
import { stories } from '@/stories/catalog';
import { brand } from '@/theme/palette';
import { Band } from '@/ui/Band';
import { fluid } from '@/ui/wide';

/** What a family new to Lullumi wants to know, below the stories on the home page. */
export function HomeWelcome() {
  return (
    <>
      <Section ground="cream" title="How a Lullumi story works">
        <Step
          {...howItWorks.hero}
          picture={hero}
          label="The character maker: a smiling boy in a slate blue suit with his fox, in a frame of planets and comets, beside rows of outfits to pick."
        >
          <Link href="/try" asChild>
            <Button variant="soft" tone="accent" size="md">
              Try your own story
            </Button>
          </Link>
        </Step>
        <Step
          title={howItWorks.book.title}
          text={howItWorks.book.text(stories.length)}
          picture={readingInTheLeaves}
          label="A bunny, Lumi the fox, Luna the wolf pup and a purple cat laugh over a glowing book among big sunny leaves."
        />
        <Step
          {...howItWorks.choice}
          picture={choose}
          label="Lumi the fox points to a castle in the sky from a flying boat full of friends."
        />
      </Section>

      <Band ground="day">
        <View style={styles.friends}>
          <Image
            source={friends}
            style={styles.friendsArt}
            contentFit="cover"
            loading="lazy"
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

      <Section ground="cream" title="Our story">
        <FounderStory />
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

/** One step of how a story works: every step's picture has the same size and shape. */
function Step({
  picture,
  label,
  title,
  text,
  children,
}: {
  readonly picture: number;
  readonly label: string;
  readonly title: string;
  readonly text: string;
  readonly children?: ReactNode;
}) {
  return (
    <View style={styles.step}>
      <Image
        source={picture}
        style={styles.stepArt}
        contentFit="cover"
        loading="lazy"
        accessibilityLabel={label}
      />
      <View style={styles.stepWords}>
        <Point title={title} text={text} />
        {children ? <Inline style={styles.stepMore}>{children}</Inline> : null}
      </View>
    </View>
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
      <Heading level="3" size="sm" style={styles.pointTitle}>
        {title}
      </Heading>
      <Text role="body" tone="secondary" style={styles.pointText}>
        {text}
      </Text>
    </Stack>
  );
}

const styles = StyleSheet.create({
  // Side by side where they fit, one under another on a phone.
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 28 },
  // The words sit beside the picture, or below it on a phone.
  step: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 32, rowGap: 10 },
  stepArt: {
    flexGrow: 3,
    flexShrink: 1,
    flexBasis: 280,
    maxWidth: fluid(640, 46, 820),
    aspectRatio: 1.5,
    borderRadius: 24,
  },
  pointTitle: { fontSize: fluid(18, 1.5, 28), lineHeight: fluid(24, 2, 36) },
  pointText: { fontSize: fluid(16, 1.1, 21), lineHeight: fluid(24, 1.65, 31) },
  stepMore: { marginTop: 12 },
  stepWords: { flexGrow: 1, flexShrink: 1, flexBasis: 240 },
  friends: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 28 },
  friendsArt: { flexGrow: 1, flexShrink: 1, flexBasis: 280, aspectRatio: 1.57, borderRadius: 24 },
  friendsWords: { flexGrow: 1, flexShrink: 1, flexBasis: 280, gap: 8 },
  promise: { flexGrow: 1, flexShrink: 1, flexBasis: 360 },
  question: { borderBottomWidth: 1, borderColor: brand.violetGlow, paddingBottom: 12 },
  ask: { flexDirection: 'row', alignItems: 'center', minHeight: 48, gap: 12 },
  askWords: {
    flexGrow: 1,
    flexShrink: 1,
    fontSize: fluid(18, 1.2, 22),
    lineHeight: fluid(26, 1.7, 32),
  },
});
