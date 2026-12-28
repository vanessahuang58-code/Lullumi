import { useController, useSuspense } from '@data-client/react';
import { Button, Inline, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { getArcade } from '@/games/arcade';
import {
  asksHowItFelt,
  feel,
  getVocab,
  saveVocab,
  starterWords,
  vocabValues,
  type Feel,
} from '@/reading/vocab';
import { getWordBank, saveWordBank } from '@/reading/wordBank';
import { ReadToMe } from '@/ui/ReadToMe';

import { growReader } from './settings';

const question = 'How was that book?';
const faces: readonly { readonly how: Feel; readonly icon: string; readonly label: string }[] = [
  { how: 'easy', icon: '😌', label: 'Easy' },
  { how: 'right', icon: '🙂', label: 'Just right' },
  { how: 'tricky', icon: '😅', label: 'Tricky' },
];

/**
 * At the end of each book: "How was that book?" with three faces. The answer
 * moves the level of the words the games quiz, and through Autopilot, slowly,
 * how hard the words in books are.
 * The first answer also fills the word stars with practice words from the
 * child's books.
 */
export function HowItFelt() {
  const vocab = useSuspense(getVocab);
  const { words: bank } = useSuspense(getWordBank);
  const { grade } = useSuspense(getArcade);
  const ctrl = useController();
  /** Set once answered: how many practice words Lumi just added. */
  const [added, setAdded] = useState<number | undefined>(undefined);

  if (added !== undefined) {
    return (
      <Stack gap="3" align="center">
        <Text role="body" style={styles.center} accessibilityLiveRegion="polite">
          {added > 0
            ? `Thank you! Lumi picked ${added} words from your books to practice. ⭐`
            : 'Thank you! Your games will fit just right.'}
        </Text>
        {added > 0 ? (
          <Link href="/words" asChild>
            <Button tone="accent" variant="soft" size="lg">
              ⭐ See my word stars
            </Button>
          </Link>
        ) : null}
      </Stack>
    );
  }
  if (!asksHowItFelt(vocab)) return null;

  function answer(how: Feel) {
    const first = vocab.askedAt === 0;
    const next = feel(vocabValues(vocab), grade, how);
    void ctrl.fetch(saveVocab, next);
    void ctrl.fetch(growReader, how);
    if (!first) {
      setAdded(0);
      return;
    }
    // The first answer gives the child practice words, even if they never save one.
    const filled = starterWords(next, grade, bank);
    if (filled.length > bank.length) void ctrl.fetch(saveWordBank, filled);
    setAdded(filled.length - bank.length);
  }

  return (
    <Stack gap="3" align="center">
      <Inline gap="3" align="center" justify="center" wrap="nowrap">
        <ReadToMe
          size="small"
          text={`${question} ${faces.map(({ label }) => label).join(', ')}?`}
          label={`Read it to me: ${question}`}
        />
        <Text role="heading" style={styles.question}>
          {question}
        </Text>
      </Inline>
      <Inline gap="2" justify="center" wrap="nowrap" style={styles.faces}>
        {faces.map(({ how, icon, label }) => (
          <Button
            key={how}
            tone="accent"
            variant="soft"
            size="lg"
            style={styles.face}
            accessibilityLabel={label}
            onPress={() => answer(how)}
          >
            <Stack gap="1" align="center">
              <Text role="headingXl" accessible={false}>
                {icon}
              </Text>
              <Text role="label" numberOfLines={1}>
                {label}
              </Text>
            </Stack>
          </Button>
        ))}
      </Inline>
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  question: { textAlign: 'center', flexShrink: 1 },
  faces: { alignSelf: 'stretch' },
  // Three in a row on a phone too.
  face: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    maxWidth: 140,
    minHeight: 112,
    paddingHorizontal: 4,
    justifyContent: 'center',
  },
});
