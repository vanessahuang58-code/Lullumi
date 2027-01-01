import { useController } from '@data-client/react';
import { Button, Inline, Pressable, Stack, Text } from '@reactive/silk-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { PaintedFriend } from '@/avatar/PaintedFriend';
import { GrownUpQuestion } from '@/family/GrownUpQuestion';
import type { Language } from '@/language/language';
import { Glass } from '@/ui/Glass';
import { GlowHeading } from '@/ui/GlowHeading';
import { Image } from '@/ui/Image';
import { SkyPage } from '@/ui/Page';
import { ReadToMe } from '@/ui/ReadToMe';
import { SparkLink } from '@/ui/SparkLink';

import type { LeftBook } from './openBooks';
import { readerWords } from './readerWords';
import { letGoOfOpenBook } from './settings';

/**
 * In place of a new book's cover while the child has as many books partway
 * read as their grown-up allows: those covers, each the way back to its page.
 * A grown-up can put one back on the shelf instead.
 */
export function FinishFirst({
  books,
  language,
}: {
  readonly books: readonly LeftBook[];
  readonly language: Language;
}) {
  const copy = readerWords[language];
  const [only] = books;
  const alone = books.length === 1;
  const title = alone ? copy.finishFirst : copy.finishOneFirst;
  const line = alone && only ? copy.waitsAt(only.title, only.page) : copy.whichOne;
  const aloud =
    alone && only
      ? copy.waitsAloud(only.title)
      : [line, ...books.map((book) => `${book.title}.`)].join(' ');
  return (
    <SkyPage>
      <Glass>
        <Stack gap="4" align="center">
          <PaintedFriend pet="fox" label="Lumi the fox" size={90} />
          <GlowHeading level="1" size="lg" style={styles.center}>
            {title}
          </GlowHeading>
          <Inline gap="3" align="center" justify="center" wrap="nowrap">
            <Text role="body" style={[styles.center, styles.shrink]}>
              {line}
            </Text>
            <ReadToMe
              size="small"
              language={language}
              text={`${title} ${aloud}`}
              label={copy.readItToMe}
            />
          </Inline>
          <Inline gap="4" justify="center" align="start" wrap="wrap">
            {books.map((book) => (
              <Link key={book.id} href={book.href} replace asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={`${copy.keepReading}: ${book.title}`}
                  style={alone ? styles.big : styles.book}
                >
                  <Image source={book.cover} style={styles.cover} accessible={false} alt="" />
                  {alone ? null : (
                    <>
                      <Text role="label" style={styles.center}>
                        {book.title}
                      </Text>
                      <Text role="bodySm" tone="secondary" style={styles.center}>
                        {copy.pageOf(book.page, book.pages)}
                      </Text>
                    </>
                  )}
                </Pressable>
              </Link>
            ))}
          </Inline>
          {alone && only ? (
            <Inline justify="center">
              <SparkLink href={only.href}>{copy.keepReading}</SparkLink>
            </Inline>
          ) : null}
          <Swap books={books} language={language} />
        </Stack>
      </Glass>
    </SkyPage>
  );
}

/** The grown-up's way out: past the quick question, they pick the book to leave unfinished. */
function Swap({
  books,
  language,
}: {
  readonly books: readonly LeftBook[];
  readonly language: Language;
}) {
  const copy = readerWords[language];
  const ctrl = useController();
  const [step, setStep] = useState<'closed' | 'asking' | 'picking'>('closed');
  const letGo = (book: LeftBook) => void ctrl.fetch(letGoOfOpenBook, { book: book.id });
  if (step === 'closed') {
    return (
      <Inline justify="center">
        <Button variant="ghost" tone="neutral" size="md" onPress={() => setStep('asking')}>
          {copy.letThemSwap}
        </Button>
      </Inline>
    );
  }
  if (step === 'asking') {
    // With one book waiting there is nothing to pick.
    return (
      <GrownUpQuestion
        words={copy.grownUpQuestion}
        onPass={() => (books.length === 1 ? letGo(books[0]!) : setStep('picking'))}
      />
    );
  }
  return (
    <Stack gap="3" align="center">
      <Text role="label" style={styles.center}>
        {copy.whichToSwap}
      </Text>
      {books.map((book) => (
        <Button key={book.id} variant="soft" tone="neutral" size="md" onPress={() => letGo(book)}>
          {book.title}
        </Button>
      ))}
    </Stack>
  );
}

const styles = StyleSheet.create({
  center: { textAlign: 'center' },
  shrink: { flexShrink: 1 },
  big: { width: 150 },
  book: { width: 124, gap: 6 },
  cover: { width: '100%', aspectRatio: 3 / 4, borderRadius: 18 },
});
