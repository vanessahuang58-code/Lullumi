import { a11yState, Button, Heading, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import choose from '@/assets/brand/home/welcome/choose.webp';
import friends from '@/assets/brand/home/welcome/friends.webp';
import hero from '@/assets/brand/home/welcome/hero.webp';
import openABook from '@/assets/brand/home/welcome/open-a-book.webp';
import { firstQuestions, howItWorks, promises } from '@/info/content';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';

/** One picture per step of `howItWorks`, in the same order. */
const stepPictures = [
  { source: hero, label: 'A girl with a gold star in her long brown hair, under a starry sky.' },
  { source: openABook, label: 'The friends read a book together in a blanket fort.' },
  { source: choose, label: 'The friends point the way from a flying boat.' },
] as const;

/** What a family new to Lullumi wants to know, below the stories on the home page. */
export function HomeWelcome() {
  return (
    <>
      <Section title="How a Lullumi story works">
        <View style={styles.row}>
          {howItWorks.map(({ title, text }, at) => {
            const { source, label } = stepPictures[at]!;
            return (
              <View key={title} style={styles.step}>
                <Image
                  source={source}
                  style={styles.stepArt}
                  contentFit="cover"
                  accessibilityLabel={label}
                />
                <Point title={title} text={text} />
              </View>
            );
          })}
        </View>
      </Section>

      <Glass>
        <View style={styles.friends}>
          <Image
            source={friends}
            style={styles.friendsArt}
            contentFit="cover"
            accessibilityLabel="Dream the bunny, Lumi the fox, Nova the cat and Luna the wolf pup wave from a balloon basket."
          />
          <View style={styles.friendsWords}>
            <GlowHeading level="2" size="md">
              Friends who come along
            </GlowHeading>
            <Text role="body" tone="secondary">
              Lumi, Luna, Dream, Nova and the rest of the crew have stories of their own.
            </Text>
          </View>
        </View>
      </Glass>

      <Section title="Made so parents can relax">
        <View style={styles.row}>
          {promises.map(({ icon, title, text }) => (
            <View key={title} style={styles.promise}>
              <Text role="body" style={styles.icon} accessible={false}>
                {icon}
              </Text>
              <View style={styles.shrink}>
                <Point title={title} text={text} />
              </View>
            </View>
          ))}
        </View>
      </Section>

      <Section title="Parents ask">
        {firstQuestions.map((asked, at) => (
          <Question key={asked.question} {...asked} startOpen={at === 0} />
        ))}
        <Inline justify="center">
          <Link href="/faq" asChild>
            <Button variant="ghost" tone="accent" size="md">
              More questions
            </Button>
          </Link>
        </Inline>
      </Section>
    </>
  );
}

function Section({ title, children }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <Glass>
      <Stack gap="4">
        <GlowHeading level="2" size="md" style={styles.center}>
          {title}
        </GlowHeading>
        {children}
      </Stack>
    </Glass>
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
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 20 },
  step: { flexGrow: 1, flexShrink: 1, flexBasis: 190, gap: 10 },
  stepArt: { width: '100%', aspectRatio: 1.4, borderRadius: 20 },
  friends: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 28 },
  friendsArt: { flexGrow: 1, flexShrink: 1, flexBasis: 280, aspectRatio: 1.57, borderRadius: 24 },
  friendsWords: { flexGrow: 1, flexShrink: 1, flexBasis: 280, gap: 8 },
  promise: { flexDirection: 'row', gap: 12, flexGrow: 1, flexShrink: 1, flexBasis: 360 },
  icon: { fontSize: 28, lineHeight: 36 },
  shrink: { flexShrink: 1 },
  question: { width: '100%', maxWidth: 720, alignSelf: 'center' },
  ask: { flexDirection: 'row', alignItems: 'center', minHeight: 48, gap: 12 },
  askWords: { flexGrow: 1, flexShrink: 1, fontSize: 18, lineHeight: 26 },
  center: { textAlign: 'center' },
});
